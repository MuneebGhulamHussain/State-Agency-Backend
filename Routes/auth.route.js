import express from "express"
import { loginHandler, signupController } from "../Controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/signup",signupController)
authRouter.post("/login",loginHandler)

export default authRouter;