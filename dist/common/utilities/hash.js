"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const env_service_js_1 = require("../../config/env.service.js");
const generateHash = async ({ plaintext, salt = env_service_js_1.env.salt, }) => {
    let hash = await bcrypt_1.default.hash(plaintext, salt);
    return hash;
};
exports.generateHash = generateHash;
const compareHash = async ({ plaintext, hashText, }) => {
    let isCompare = await bcrypt_1.default.compare(plaintext, hashText);
    return isCompare;
};
exports.compareHash = compareHash;
