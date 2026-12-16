import { Router } from 'express';
import { cryptoGet } from '../controllers/cryptoController.js';

const cryptoRouter = Router();

cryptoRouter.get('/', cryptoGet);

export default cryptoRouter;
