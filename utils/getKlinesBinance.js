import { Spot, SPOT_REST_API_PROD_URL } from "@binance/spot";

const binanceClient = new Spot({
  configurationRestAPI: {
    basePath: SPOT_REST_API_PROD_URL,
  },
});

async function getKlinesBinance({
  symbol,
  interval,
  startTime,
  endTime,
  limit,
}) {
  // Pass the dynamic `params` object directly into Binance SDK
  const klines = await binanceClient.restAPI
    .klines({ symbol, interval, limit, startTime, endTime })
    .then((response) => response.data())
    .catch((error) => {
      throw error;
    });

  return klines.map((k) => ({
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
}

export default getKlinesBinance;
