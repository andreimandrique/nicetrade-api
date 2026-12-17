function hasRecentOverboughtRsi(candles) {
  if (!Array.isArray(candles)) {
    return false;
  }

  for (const candle of candles.slice(-3)) {
    const rsi = candle?.rsi;

    if (rsi === null || rsi === undefined) {
      continue;
    }

    if (rsi >= 70) {
      return true;
    }
  }

  return false;
}

export default hasRecentOverboughtRsi;
