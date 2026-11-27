import mongoose from "mongoose";

const otpVerificationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },

    channel: {
        type: String,
        enum: ["email", "phone"],
        required: true
    },

    target: {
        type: String,
        required: true
    },

    purpose: {
        type: String,
        enum: [
            "email_verification",
            "phone_verification",
            "password_reset"
        ],
        required: true
    },

    otpHash: {
        type: String,
        required: true
    },

    attempts: {
        type: Number,
        default: 0
    },

    expiresAt: {
        type: Date,
        required: true
    },

    consumedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

// Automatically delete expired documents
otpVerificationSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

// One active OTP record per user, channel and purpose
otpVerificationSchema.index(
    { userId: 1, channel: 1, purpose: 1 },
    { unique: true }
);

export default mongoose.model(
    "OtpVerification",
    otpVerificationSchema
);