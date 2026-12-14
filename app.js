import "dotenv/config";
import express from "express";

import indexRouter from "./routes/indexRoute.js";
import klineRouter from "./routes/klineRoute.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/", indexRouter);
app.use("/klines", klineRouter);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
