import { prisma } from '../lib/prisma.js';

const signalGet = async (req, res) => {
  try {
    const signals = await prisma.signal.findMany({
      select: {
        id: true,
        cryptoId: true,
        interval: true,
        hasBullishDivergence: true,
        hasBearishDivergence: true,
        hasOverboughtRsi: true,
        hasOversoldRsi: true,
        scannedAt: true,
        crypto: {
          select: {
            id: true,
            name: true,
            symbol: true,
          },
        },
      },
      orderBy: {
        crypto: {
          symbol: 'asc',
        },
      },
    });

    res.status(200).json(signals);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'there is an error retrieving signals' });
  }
};

export { signalGet };
