"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsOrigin = void 0;
const cors_1 = __importDefault(require("cors"));
const env_service_js_1 = require("../../config/env.service.js");
exports.corsOrigin = (0, cors_1.default)({
    origin: env_service_js_1.env.origin,
});
