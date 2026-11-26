"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decrypting = exports.encrypting = void 0;
const crypto_1 = __importDefault(require("crypto"));
const env_service_js_1 = require("../../config/env.service.js");
const encrypting = ({ data }) => {
    let key = Buffer.from(env_service_js_1.env.encKey, "hex");
    const iv = crypto_1.default.randomBytes(env_service_js_1.env.envIvLength);
    const cipher = crypto_1.default.createCipheriv(env_service_js_1.env.encAlgo, key, iv);
    let encrypted = cipher.update(String(data), "utf-8", "hex");
    encrypted += cipher.final("hex");
    return `${iv.toString("hex")}::${encrypted}`;
};
exports.encrypting = encrypting;
const decrypting = ({ data }) => {
    let [iv, cipher] = String(data).split("::");
    iv = Buffer.from(iv, "hex");
    let key = Buffer.from(env_service_js_1.env.encKey, "hex");
    let plainText = crypto_1.default.createDecipheriv(env_service_js_1.env.encAlgo, key, iv);
    let result = plainText.update(cipher, "hex", "utf-8");
    result += plainText.final("utf-8");
    return result;
};
exports.decrypting = decrypting;
