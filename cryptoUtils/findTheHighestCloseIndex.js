function findTheHighestCloseIndex(candles) {
  let highestIndex = -1;
  let highestValue = -Infinity;

  for (let i = 0; i < candles.length; i++) {
    const candle = candles[i];

    // Skip if it's not a final candle
    if (candle.isFinal !== true) continue;

    // Skip if RSI is missing
    if (candle.rsi === null || candle.rsi === undefined) continue;

    const close = parseFloat(candle.close);

    if (close > highestValue) {
      highestValue = close;
      highestIndex = i; // Save the index location
    }
  }

  return highestIndex; // Returns the index of the highest close
}

export default findTheHighestCloseIndex;