import splitArrayOfObjectToHalf from '../cryptoUtils/splitArrayOfObjectToHalf.js';
import findTheHighestCloseIndex from '../cryptoUtils/findTheHighestCloseIndex.js';

function hasBearishDivergence(candles) {
  const { firstHalf, secondHalf } = splitArrayOfObjectToHalf(candles);

  const pivot1 = findTheHighestCloseIndex(firstHalf);
  const pivot2 = findTheHighestCloseIndex(secondHalf);

  // Guard against halves with no valid finalized candles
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

  // 3. Check Bearish Divergence Rules:
  // - Price made a higher close (Close 2 >= Close 1)
  // - RSI made a lower high (RSI 2 < RSI 1)
  const isPriceHigherHigh = close2 >= close1;
  const isRsiLowerHigh = rsi2 < rsi1;

  return isPriceHigherHigh && isRsiLowerHigh;
}

export default hasBearishDivergence;
