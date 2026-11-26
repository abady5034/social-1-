"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const application_exception_1 = require("../exception/application.exception");
const user_model_1 = require("../../database/model/user.model");
const env_service_1 = require("../../config/env.service");
const auth = async (req, res, next) => {
    let token = req.headers.authorization;
    if (!token)
        throw new application_exception_1.UnAuthorizedException({ message: "Auth Users Only" });
    let decoded = jsonwebtoken_1.default.decode(token);
    let signature;
    switch (decoded.aud) {
        case "admin":
            signature = env_service_1.env.adminAccessSign;
            break;
        default:
            signature = env_service_1.env.userAccessSign;
            break;
    }
    try {
        let decodedData = jsonwebtoken_1.default.verify(token, signature);
        let user = await user_model_1.userModel.findById(decodedData.id);
        if (!user)
            throw new application_exception_1.NotFoundException({ message: "Email not found" });
        req.user = user;
        next();
    }
    catch (err) {
        throw new application_exception_1.UnAuthorizedException({ message: "Invalid Token" });
    }
};
exports.auth = auth;
