import { verifyAccessToken } from "../utils/tokenUtils.js";
import { devLog } from "../loger/devloger.js";
import sessionModel from "../models/sessionModel.js";


export const identifyUser = async (req, res, next) => {
    try {
        const accessToken = req.headers.authorization?.split(" ")[1];

        if (!accessToken) {
            return res.status(401).json({
                success: "false",
                message: "Unauthorized: Access token missing"
            })
        }

        const result = verifyAccessToken(accessToken);

        devLog("Result: ", result)

        if (!result.success) {
            return res.status(401).json({
                success: "false",
                message: "Invalid access token"
            })
        }

        const activeSession = await sessionModel.findOne({
            _id: result.decoded.sid,
            userId: result.decoded.sub,
            revokedAt: null,
            expiresAt: { $gt: new Date() }
        })


        if (!activeSession) {
            return res.status(401).json({
                success: false,
                message: "Session expired or revoked"
            });
        }

        req.user = result.decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Authentication failed"
        });
    }
}