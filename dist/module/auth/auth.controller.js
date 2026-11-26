"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const index_1 = require("../../common/index");
const validator_middleware_1 = require("../../common/middleware/validator.middleware");
const auth_validation_1 = require("./auth.validation");
const router = (0, express_1.Router)({ strict: true, caseSensitive: true });
router.get("/check-health", async (req, res) => {
    return res.status(200).json({ message: "Done From Auth" });
});
router.post("/signup", (0, validator_middleware_1.validation)({ schema: auth_validation_1.signUpSchema }), async (req, res) => {
    let data = await auth_service_1.default.signup(req.body);
    (0, index_1.response)({ res, ...data });
});
router.post("/verify-account", (0, validator_middleware_1.validation)({ schema: auth_validation_1.verifyAccountSchema }), async (req, res) => {
    let data = await auth_service_1.default.verifyAccount(req.body);
    (0, index_1.response)({ res, ...data });
});
router.post("/resnd-otp", (0, validator_middleware_1.validation)({ schema: auth_validation_1.resendOtpSchema }), async (req, res) => {
    let data = await auth_service_1.default.resendOtp(req.body);
    (0, index_1.response)({ res, ...data });
});
router.post("/login", (0, validator_middleware_1.validation)({ schema: auth_validation_1.loginSchema }), async (req, res) => {
    let issuer = `${req.protocol}://${req.host}`;
    let data = await auth_service_1.default.login(req.body, issuer);
    (0, index_1.response)({ res, ...data });
});
router.post("/rotateToken", (0, validator_middleware_1.validation)({ schema: auth_validation_1.rotateTokenSchema }), async (req, res) => {
    let issuer = `${req.protocol}://${req.host}`;
    let data = await auth_service_1.default.rotateToken(req.body, issuer);
    (0, index_1.response)({ res, ...data });
});
router.post("/forget-password", (0, validator_middleware_1.validation)({ schema: auth_validation_1.forgetPasswordSchema }), async (req, res) => {
    let data = await auth_service_1.default.forgetPassword(req.body);
    (0, index_1.response)({ res, ...data });
});
router.post("/rotateToken", (0, validator_middleware_1.validation)({ schema: auth_validation_1.confirmforgetPasswordSchema }), async (req, res) => {
    let issuer = `${req.protocol}://${req.host}`;
    let data = await auth_service_1.default.confirmforgetPassword(req.body, issuer);
    (0, index_1.response)({ res, ...data });
});
router.post("/forget-password", (0, validator_middleware_1.validation)({ schema: auth_validation_1.newPasswordSchema }), async (req, res) => {
    let data = await auth_service_1.default.newPassword(req.body);
    (0, index_1.response)({ res, ...data });
});
router.post("/reset-password", (0, validator_middleware_1.validation)({ schema: auth_validation_1.resetPasswordSchema }), async (req, res) => {
    let data = await auth_service_1.default.resetPassword(req.body, req.body);
    (0, index_1.response)({ res, ...data });
});
exports.default = router;
