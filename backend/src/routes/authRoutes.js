import express from 'express';
import { signupController } from '../controllers/authController/signupController.js';
import { signinController } from '../controllers/authController/signinController.js';


const authRouter = express.Router();

authRouter.post('/signup',signupController);
authRouter.post('/signin',signinController);

export default authRouter;