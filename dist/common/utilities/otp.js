"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmOTP = exports.sendOTP = void 0;
const crypto_1 = __importDefault(require("crypto"));
const index_1 = require("../index");
const sendOTP = async ({ userId, recipients, purpose, expireIn = 5, }) => {
    let userKey = index_1.redis.getUserOTPKey(userId);
    if (await index_1.redis.exists({ key: userKey }))
        throw new index_1.BadRequestException({
            message: "There is a OTP \nCheck your email",
        });
    let otp = crypto_1.default.randomInt(99999, 1000000);
    let otpEnc = (0, index_1.encrypting)({ data: otp });
    index_1.emailEvents.emit("sendOtpEmail", {
        recipients,
        otp,
        purpose,
        expireIn,
    });
    await index_1.redis.set({ key: userKey, value: otpEnc, ttl: expireIn });
};
exports.sendOTP = sendOTP;
const confirmOTP = async ({ otp, userId, }) => {
    let userKey = index_1.redis.getUserOTPKey(userId);
    if (!(await index_1.redis.exists({ key: userKey })))
        throw new index_1.BadRequestException({ message: "OTP Not Found" });
    let otpDenc = (0, index_1.decrypting)({ data: await index_1.redis.get({ key: userKey }) });
    if (String(otp) !== otpDenc)
        throw new index_1.BadRequestException({ message: "OTP Wrong" });
    await index_1.redis.del({ key: userKey });
};
exports.confirmOTP = confirmOTP;
