import { Router } from "express";
import { getUserInfo, login, signup } from "../controllers/AuthController.js";

const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.get("/user-info", getUserInfo);

export default authRouter;
