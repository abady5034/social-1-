"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmNewToken = exports.newToken = exports.rotateToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_service_js_1 = require("../../config/env.service.js");
const role_enum_js_1 = require("../Enum/role.enum.js");
const index_js_1 = require("../index.js");
const generateToken = ({ user, issuer, }) => {
    let signature;
    let refreshSignature;
    let aud;
    switch (user.role) {
        case role_enum_js_1.RoleEnum.admin:
            signature = env_service_js_1.env.adminAccessSign;
            refreshSignature = env_service_js_1.env.adminRefreshSign;
            aud = "user";
            break;
        default:
            signature = env_service_js_1.env.userAccessSign;
            refreshSignature = env_service_js_1.env.userRefreshSign;
            aud = "admin";
            break;
    }
    let accessToken = jsonwebtoken_1.default.sign({ id: user._id }, signature, {
        expiresIn: env_service_js_1.env.accessExpire,
        audience: aud,
        issuer,
    });
    let refreshToken = jsonwebtoken_1.default.sign({ id: user._id }, refreshSignature, {
        expiresIn: env_service_js_1.env.refreshExpire,
        audience: aud,
        issuer,
    });
    return { accessToken, refreshToken };
};
exports.generateToken = generateToken;
const rotateToken = ({ refreshToken, issuer, }) => {
    let decoded = jsonwebtoken_1.default.decode(refreshToken);
    let signature;
    let aud;
    switch (decoded.aud) {
        case role_enum_js_1.RoleEnum.admin:
            signature = env_service_js_1.env.adminAccessSign;
            aud = "admin";
            break;
        default:
            signature = env_service_js_1.env.userAccessSign;
            aud = "user";
            break;
    }
    let accessToken = jsonwebtoken_1.default.sign({ id: decoded.id }, signature, {
        expiresIn: env_service_js_1.env.accessExpire,
        audience: aud,
        issuer,
    });
    return accessToken;
};
exports.rotateToken = rotateToken;
const newToken = async ({ user, issuer, sub }) => {
    let token = jsonwebtoken_1.default.sign({ id: user._id }, env_service_js_1.env.newTokenSign, {
        subject: sub,
        expiresIn: env_service_js_1.env.newTokenExpire,
        issuer,
    });
    await index_js_1.redis.set({ key: index_js_1.redis.getNewTokenKey(String(user._id)), value: token, ttl: 10 * 60 });
    return token;
};
exports.newToken = newToken;
const confirmNewToken = async ({ user, token }) => {
    if (!(await index_js_1.redis.exists({ key: index_js_1.redis.getNewTokenKey(String(user._id)) })))
        throw new index_js_1.BadRequestException({ message: "Error" });
    try {
        let decoded = jsonwebtoken_1.default.verify(token, env_service_js_1.env.newTokenSign);
        return decoded;
    }
    catch (error) {
        throw new index_js_1.BadRequestException({ message: `Error : ${error}` });
    }
};
exports.confirmNewToken = confirmNewToken;
