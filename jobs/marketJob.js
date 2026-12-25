import addDelay from '../utils/addDelay.js';
import { prisma } from '../lib/prisma.js';
import {
  Spot,
  SPOT_REST_API_PROD_URL,
  TooManyRequestsError,
  BadRequestError,
} from '@binance/spot';

import enrichKlinesWithRsi from '../cryptoUtils/enrichKlinesWithRsi.js';
import hasBullishDivergence from '../cryptoUtils/hasBullishDivergence.js';
import hasBearishDivergence from '../cryptoUtils/hasBearishDivergence.js';
import hasRecentOverboughtRsi from '../cryptoUtils/hasRecentOverboughtRsi.js';
import hasRecentOversoldRsi from '../cryptoUtils/hasRecentOversoldRsi.js';

const binanceClient = new Spot({
  configurationRestAPI: {
    basePath: SPOT_REST_API_PROD_URL,
  },
});

async function marketJob() {
  const interval = '1h';
  const limit = 30;
  const DELAY_MS = 300;

  let allCrypto;

  try {
    allCrypto = await prisma.crypto.findMany();
  } catch (error) {
    console.warn(error);
    return;
  }

  if (allCrypto.length === 0) {
    console.log('No crypto found to scan.');
    return;
  }

  for (const crypto of allCrypto) {
    let response;
    const cryptoSymbol = crypto.symbol;

    try {
      response = await binanceClient.restAPI
        .klines({ symbol: cryptoSymbol, interval, limit })
        .then((response) => response.data());
    } catch (error) {
      if (error instanceof TooManyRequestsError) {
        console.warn(
          `Binance rate limit hit on ${cryptoSymbol}. Stopping loop.`,
        );
        throw error;
      } else if (error instanceof BadRequestError) {
        console.warn(`Skipping invalid symbol: ${cryptoSymbol}`);
        continue;
      } else {
        throw error;
      }
    }

    const klines = response.map((k) => ({
      symbol: cryptoSymbol,
      open: k[1],
      high: k[2],
      low: k[3],
      close: k[4],
      volume: k[5],
      openTime: k[0],
      closeTime: k[6],
      isFinal: Number(k[6]) < Date.now(),
    }));

    const klinesWithRsi = enrichKlinesWithRsi(klines).filter(
      (kline) => kline.rsi !== null,
    );

    const signal = {
      hasBullishDivergence: hasBullishDivergence(klinesWithRsi),
      hasBearishDivergence: hasBearishDivergence(klinesWithRsi),
      hasOverboughtRsi: hasRecentOverboughtRsi(klinesWithRsi),
      hasOversoldRsi: hasRecentOversoldRsi(klinesWithRsi),
    };

    // console.log(klinesWithRsi);
    // console.log(signal.hasBearishDivergence);
    // console.log(signal.hasBullishDivergence);
    // console.log(signal.hasOverboughtRsi);
    // console.log(signal.hasOversoldRsi);

    const scannedAt = new Date();

    try {
      await prisma.signal.upsert({
        where: {
          cryptoId_interval: {
            cryptoId: crypto.id,
            interval,
          },
        },
        update: {
          ...signal,
          scannedAt,
        },
        create: {
          cryptoId: crypto.id,
          interval,
          ...signal,
          scannedAt,
        },
      });
    } catch (error) {
      console.warn(`Failed to save signal for ${cryptoSymbol}:`, error);
    }

    await addDelay(DELAY_MS);
  }
}

export default marketJob;
