const klineGet = (req, res) => {
  res.status(200).json({ message: 'Hello Kline :>' });
};

const klinePost = async (req, res) => {
  res.status(200).json({ message: 'Post Kline :3' });
};

export { klineGet, klinePost };
