import { Router } from "express";
import { identifyUser } from "../middlewares/authMiddleware.js";
import { sendEmailOtp, verifyEmailOtp } from "../controllers/verificationController.js";

const verificationRouter = Router();


verificationRouter.post("/email/send-otp", identifyUser, sendEmailOtp)

verificationRouter.post("/email/verify-otp", identifyUser, verifyEmailOtp)

export default verificationRouter