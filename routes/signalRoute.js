import { Router } from 'express';
import { signalGet } from '../controllers/signalController.js';

const signalRouter = Router();

signalRouter.get('/', signalGet);

export default signalRouter;
