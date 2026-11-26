"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.limit = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
exports.limit = (0, express_rate_limit_1.default)({
    windowMs: 10 * 60 * 1000,
    limit: 200,
    message: "Too Many Request",
});
