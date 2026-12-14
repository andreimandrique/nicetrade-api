import { TooManyRequestsError, BadRequestError } from "@binance/spot";
import getKlinesBinance from "../utils/getKlinesBinance.js";
import enrichKlinesWithRsi from "../utils/enrichKlinesWithRsi.js";
import hasBullishDivergence from "../utils/hasBullishDivergence.js";
import hasBearishDivergence from "../utils/hasBearishDivergence.js";

const INTERVAL = "1h";
const LIMIT = 30;
const DELAY_MS = 500;
const DELAY_MS_RATE_LIMIT = 60000;
const DELAY_MS_GENERAL_ERROR = 2000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function marketWorker() {
  const cryptoList = ["BTCUSDT", "ETHUSDT", "BNBUSDT"];

  for (const crypto of cryptoList) {
    console.log(crypto);
  }

  // const cryptoKlines = [];

  // for (const token of latestListingCrypto) {
  //   const symbol = token.symbol;
  //   const cryptoSymbol = `${symbol}USDT`;

  //   try {
  //     const klines = await getKlinesBinance({
  //       symbol: cryptoSymbol,
  //       interval: INTERVAL,
  //       limit: LIMIT,
  //     });

  //     cryptoKlines.push({
  //       symbol: cryptoSymbol,
  //       klines: enrichKlinesWithRsi(klines),
  //     });
  //   } catch (error) {
  //     if (error instanceof TooManyRequestsError) {
  //       console.warn(
  //         `Binance rate limit hit on ${cryptoSymbol}. Cooling down for 60s...`,
  //       );
  //       await sleep(DELAY_MS_RATE_LIMIT);
  //     } else if (error.code === -1121) {
  //       console.warn(`Skipping invalid trading pair: ${cryptoSymbol}`);
  //     } else {
  //       console.error(`General error on ${cryptoSymbol}:`, error);
  //       await sleep(DELAY_MS_GENERAL_ERROR);
  //     }
  //   }

  //   await sleep(DELAY_MS);
  // }

  // //console.log(cryptoKlines);
  // for (const cryptoKline of cryptoKlines) {
  //   //console.log(cryptoKline.klines);
  //   console.log(
  //     `${cryptoKline.symbol} has bullish divegrence ${hasBullishDivergence(cryptoKline.klines)}`,
  //   );
  //   console.log(
  //     `${cryptoKline.symbol} has bearish divegrence ${hasBearishDivergence(cryptoKline.klines)}`,
  //   );
  // }
}

export default marketWorker;
