import { CronJob } from 'cron';
import { TooManyRequestsError } from '@binance/spot';

import marketJob from './marketJob.js';

let isMarketJobRunning = false;
let rateLimitResumeTimeout = null;

const marketJobSchedule = new CronJob('0 * * * *', runMarketJob);

async function runMarketJob() {
  if (isMarketJobRunning) {
    return;
  }

  isMarketJobRunning = true;

  try {
    await marketJob();
  } catch (error) {
    if (error instanceof TooManyRequestsError) {
      console.warn('Binance rate limit hit. Pausing market job for 24 hours.');
      marketJobSchedule.stop();
      clearTimeout(rateLimitResumeTimeout);
      rateLimitResumeTimeout = setTimeout(() => {
        marketJobSchedule.start();
        runMarketJob();
      }, 24 * 60 * 60 * 1000);
    } else {
      console.warn('Market job failed:', error);
    }
  } finally {
    isMarketJobRunning = false;
  }
}

marketJobSchedule.start();
runMarketJob();
