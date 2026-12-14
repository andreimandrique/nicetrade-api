import {
  Spot,
  SPOT_REST_API_PROD_URL,
  TooManyRequestsError,
  BadRequestError,
} from "@binance/spot";
import { roundToNearestHours } from "date-fns";

const binanceClient = new Spot({
  configurationRestAPI: {
    basePath: SPOT_REST_API_PROD_URL,
  },
});

const DELAY_MS = 300;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const main = async () => {
  const symbols = ["BTCUSDT", "ETHHUSDT"];
  const interval = "1h";
  const limit = 30;

  for (const symbol of symbols) {
    let response;

    try {
      response = await binanceClient.restAPI
        .klines({ symbol, interval, limit })
        .then((response) => response.data());
    } catch (error) {
      if (error instanceof TooManyRequestsError) {
        console.warn(`Binance rate limit hit on ${symbol}. Stopping loop.`);
        throw error;
      } else if (error instanceof BadRequestError) {
        console.warn(`Skipping invalid symbol: ${symbol}`);
        continue;
      } else {
        throw error;
      }
    }

    const klines = response.map((k) => ({
      symbol,
      open: k[1],
      high: k[2],
      low: k[3],
      close: k[4],
      volume: k[5],
      openTime: k[0],
      closeTime: k[6],
      isFinal: Number(k[6]) < Date.now(),
    }));

    //console.log(klines);

    await sleep(DELAY_MS);
  }
};

main();
