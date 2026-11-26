"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(`./.env`) });
const port = Number(process.env.PORT);
const dbUrl = process.env.DATABASE_URI;
const redisUrl = process.env.URI_Redis;
const mood = process.env.MOOD;
const salt = Number(process.env.SALT);
const adminAccessSign = process.env.ADMIN_ACCESS_SIGNATURE;
const adminRefreshSign = process.env.ADMIN_REFRESH_SIGNATURE;
const userAccessSign = process.env.USER_ACCESS_SIGNATURE;
const userRefreshSign = process.env.USER_REFRESH_SIGNATURE;
const newTokenSign = process.env.TOKEN_SIGNATURE;
const accessExpire = Number(process.env.ACCESS_EX);
const refreshExpire = Number(process.env.REFRESH_EX);
const newTokenExpire = Number(process.env.TOKEN_EX);
const encAlgo = process.env.ENC_ALGO;
const encKey = process.env.ENV_KEY;
const envIvLength = Number(process.env.ENC_IV_LENGTH);
const appEmail = process.env.APP_EMAIL;
const appPassword = process.env.APP_PASSWORD;
const origin = process.env.ORIGIN;
exports.env = {
    port,
    dbUrl,
    redisUrl,
    mood,
    salt,
    adminAccessSign,
    adminRefreshSign,
    userAccessSign,
    userRefreshSign,
    newTokenSign,
    accessExpire,
    refreshExpire,
    newTokenExpire,
    encAlgo,
    encKey,
    envIvLength,
    appEmail,
    appPassword,
    origin,
};
