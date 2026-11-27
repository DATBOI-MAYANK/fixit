import sendEmail from "../services/email.js"
import OTPModel from "../models/verificationModel.js"
import { generateOTP, hashOTP } from "../utils/otpUtils.js";
import UserModel from "../models/userModel.js";
import { devLog } from "../loger/devloger.js";

export const sendEmailOtp = async (req, res) => {
    try {
        const userId = req.user.sub;

        const user = await UserModel.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.isEmailVerified) {
            return res.status(400).json({
                success: false,
                message: "Email is already verified"
            });
        }

        const otp = generateOTP();

        await OTPModel.findOneAndUpdate(
            {
                userId: user._id,
                channel: "email",
                purpose: "email-verification"
            },
            {
                $set: {
                    otpHash: hashOTP(otp),
                    target: user.email,
                    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
                    attempts: 0
                }
            },
            { upsert: true, new: true }
        );

        await sendEmail({
            to: user.email,
            subject: "FixIt - Email Verification OTP",
            html: `
        <div>
            <h2>Email Verification</h2>
            <p>Your FixIt verification OTP is:</p>
            <h1>${otp}</h1>
            <p>This OTP expires in 5 minutes.</p>
            <p>Do not share this OTP with anyone.</p>
        </div>
    `
        });

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully"
        })
    } catch (error) {
        devLog("Send Email OTP Error: ", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to send verification OTP"
        });
    }
}

