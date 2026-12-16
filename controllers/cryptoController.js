import { prisma } from '../lib/prisma.js';

const cryptoGet = async (req, res) => {
  try {
    const allCrypto = await prisma.crypto.findMany();
    res.status(200).json(allCrypto);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'there is an error retrieving crypto' });
  }
};

export { cryptoGet };
