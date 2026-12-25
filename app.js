import 'dotenv/config';
import express from 'express';

import './jobs/marketJobScheduler.js';

import indexRouter from './routes/indexRoute.js';
import klineRouter from './routes/klineRoute.js';
import cryptoRouter from './routes/cryptoRoute.js';
import signalRouter from './routes/signalRoute.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/', indexRouter);
app.use('/klines', klineRouter);
app.use('/cryptos', cryptoRouter);
app.use('/signals', signalRouter);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
