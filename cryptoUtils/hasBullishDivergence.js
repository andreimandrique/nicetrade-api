import splitArrayOfObjectToHalf from '../cryptoUtils/splitArrayOfObjectToHalf.js';
import findTheLowestCloseIndex from '../cryptoUtils/findTheLowestCloseIndex.js';

//const candlesWithRsi = enrichKlinesWithRsi(candles);

function hasBullishDivergence(candles) {
  const { firstHalf, secondHalf } = splitArrayOfObjectToHalf(candles);

  const pivot1 = findTheLowestCloseIndex(firstHalf);
  const pivot2 = findTheLowestCloseIndex(secondHalf);

  if (pivot1 === -1 || pivot2 === -1) {
    return false;
  }

  const pivot1Candle = firstHalf[pivot1];
  const pivot2Candle = secondHalf[pivot2];

  // 1. Extract close prices
  const close1 = parseFloat(pivot1Candle.close);
  const close2 = parseFloat(pivot2Candle.close);

  // 2. Extract RSI values
  const rsi1 = parseFloat(pivot1Candle.rsi);
  const rsi2 = parseFloat(pivot2Candle.rsi);

  // 3. Check Bullish Divergence Rules:
  // - Price made a lower close (Close 2 <= Close 1)
  // - RSI made a higher low (RSI 2 > RSI 1)
  const isPriceLowerLow = close2 <= close1;
  const isRsiHigherLow = rsi2 > rsi1;

  return isPriceLowerLow && isRsiHigherLow; // Returns true or false
}

export default hasBullishDivergence;
