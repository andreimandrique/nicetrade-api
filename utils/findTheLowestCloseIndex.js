function findTheLowestCloseIndex(candles) {
  let lowestIndex = -1;
  let lowestValue = Infinity;

  for (let i = 0; i < candles.length; i++) {
    const candle = candles[i];

    // Skip if it's not a final candle
    if (candle.isFinal !== true) continue;

    // Skip if RSI is missing
    if (candle.rsi === null || candle.rsi === undefined) continue;

    const close = parseFloat(candle.close);

    if (close < lowestValue) {
      lowestValue = close;
      lowestIndex = i; // Save the index location
    }
  }

  return lowestIndex; // Returns the index of the lowest close
}

export default findTheLowestCloseIndex;