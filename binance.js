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

const main = async () => {
  const symbols = ["BTCUSDT"];
  const interval = "1h";
  const limit = 30;

  for (const symbol of symbols) {
    const response = await binanceClient.restAPI
      .klines({ symbol, interval, limit })
      .then((response) => response.data())
      .catch((error) => {
        if (error instanceof TooManyRequestsError) {
        } else if (error instanceof BadRequestError) return;
      });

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

    console.log(klines);
  }
};

main();
