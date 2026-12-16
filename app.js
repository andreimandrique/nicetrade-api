import 'dotenv/config';
import express from 'express';

import indexRouter from './routes/indexRoute.js';
import klineRouter from './routes/klineRoute.js';
import cryptoRouter from './routes/cryptoRoute.js';

import marketJob from './jobs/marketJob.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

marketJob();

app.use('/', indexRouter);
app.use('/klines', klineRouter);
app.use('/cryptos', cryptoRouter);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
