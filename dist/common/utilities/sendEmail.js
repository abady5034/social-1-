"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOtpEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_service_js_1 = require("../../config/env.service.js");
const index_js_1 = require("../index.js");
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: env_service_js_1.env.appEmail,
        pass: env_service_js_1.env.appPassword,
    },
    tls: {
        rejectUnauthorized: false,
    },
});
const sendOtpEmail = async ({ recipients, otp, purpose, expireIn = 5, }) => {
    try {
        const info = await transporter.sendMail({
            from: `"ABADY Blog" <${env_service_js_1.env.appEmail}>`,
            ...recipients,
            subject: `ABADY - ${purpose}`,
            html: (0, index_js_1.emailTemplate)({ purpose, otp, expireIn }),
            attachments: [
                {
                    filename: "logo.png",
                    path: "./src/common/assets/logo.png",
                    cid: "brand-logo",
                },
            ],
        });
        console.log(" Email sent successfully:", info.messageId);
    }
    catch (error) {
        console.error("Email sending failed:", error);
    }
};
exports.sendOtpEmail = sendOtpEmail;
