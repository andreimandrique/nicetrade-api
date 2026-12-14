import getKlineBinance from "../utils/getKlinesBinance.js";

const main = async () => {
  const res = await getKlineBinance({
    symbol: "BNBUSDT",
    interval: "1h",
    limit: 30,
  });

  console.log(res);
};

main();
