import getKlinesBinance from "../utils/getKlinesBinance.js";

const klineGet = (req, res) => {
  res.status(200).json({ message: "Hello Kline" });
};

const klinePost = async (req, res) => {
  const { symbol, interval, limit, startTime, endTime } = req.body;

  const klines = await getKlinesBinance({
    symbol,
    interval,
    limit,
    startTime,
    endTime,
  });

  res.status(200).json(klines);
};

export { klineGet, klinePost };
