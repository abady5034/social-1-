"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbConnection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const env_service_js_1 = require("../config/env.service.js");
let uri = env_service_js_1.env.dbUrl;
const dbConnection = async () => {
    mongoose_1.default
        .connect(uri)
        .then(() => console.log("Data Base Connected"))
        .catch((err) => console.log("Error Data Base", err));
};
exports.dbConnection = dbConnection;
