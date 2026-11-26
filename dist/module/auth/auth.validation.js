"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.newPasswordSchema = exports.confirmforgetPasswordSchema = exports.forgetPasswordSchema = exports.rotateTokenSchema = exports.loginSchema = exports.resendOtpSchema = exports.verifyAccountSchema = exports.signUpSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const index_js_1 = require("../../common/Enum/index.js");
const index_js_2 = require("../../common/index.js");
exports.signUpSchema = {
    body: (lang) => zod_1.default
        .object({
        name: zod_1.default.string(),
        email: zod_1.default.email().trim().toLowerCase(),
        password: zod_1.default.string().min(6),
        confirmPassword: zod_1.default.string(),
        age: zod_1.default.number(),
        gender: zod_1.default.enum(index_js_1.GenderEnum),
        role: zod_1.default.enum(index_js_1.RoleEnum).optional().default(index_js_1.RoleEnum.user),
        phoneNumber: zod_1.default.string().optional(),
    })
        .superRefine((data, ctx) => {
        if (!index_js_2.regex.email.test(data.email)) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("invalidEmail", lang),
                path: ["email"],
            });
        }
        if (data.phoneNumber && !index_js_2.regex.phoneNumber.test(data.phoneNumber)) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("phoneErrors", lang),
                path: ["phoneNumber"],
            });
        }
        if (data.confirmPassword !== data.password) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("confirmPassword", lang),
                path: ["confirmPassword"],
            });
        }
        if (data.password.length < 8) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("minLengthPassword", lang),
                path: ["passowrd"],
            });
        }
        if (!index_js_2.regex.upperCasePassword.test(data.password)) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("upperCasePassword", lang),
                path: ["password"],
            });
        }
        if (!index_js_2.regex.lowerCasePassword.test(data.password)) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("lowerCasePassword", lang),
                path: ["password"],
            });
        }
        if (!index_js_2.regex.specialPassword.test(data.password)) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("specialPassword", lang),
                path: ["password"],
            });
        }
        if (!index_js_2.regex.numberPassword.test(data.password)) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("numberPassword", lang),
                path: ["password"],
            });
        }
        if (data.age < 18 || data.age > 60) {
            ctx.addIssue({
                code: "custom",
                message: (0, index_js_2.getErrorMessage)("numberPassword", lang),
                path: ["password"],
            });
        }
    }),
};
exports.verifyAccountSchema = {
    body: (lang) => zod_1.default.object({
        otp: zod_1.default.number().min(6).max(5),
        email: zod_1.default.email()
    })
};
exports.resendOtpSchema = {
    body: (lang) => zod_1.default.object({
        email: zod_1.default.email()
    })
};
exports.loginSchema = {
    body: (lang) => zod_1.default.object({
        email: zod_1.default.email(),
        password: zod_1.default.string()
    })
};
exports.rotateTokenSchema = {
    body: (lang) => zod_1.default.object({
        refreshToken: zod_1.default.jwt({ alg: "HS256" })
    })
};
exports.forgetPasswordSchema = {
    body: (lang) => zod_1.default.object({
        email: zod_1.default.email()
    })
};
exports.confirmforgetPasswordSchema = {
    body: (lang) => zod_1.default.object({
        email: zod_1.default.email(),
        otp: zod_1.default.number().min(6).max(6)
    })
};
exports.newPasswordSchema = {
    body: (lang) => zod_1.default.object({
        password: zod_1.default.string().min(6),
        confirmPassword: zod_1.default.string(),
        token: zod_1.default.jwt({ alg: "HS256" })
    }).refine((data) => {
        return data.password !== data.confirmPassword;
    }, {
        message: (0, index_js_2.getErrorMessage)("confirmPassword", lang),
        path: ["confirmPassword"]
    })
};
exports.resetPasswordSchema = {
    body: (lang) => zod_1.default.object({
        oldPassword: zod_1.default.string(),
        newPassword: zod_1.default.string(),
        confirmNewPassword: zod_1.default.string(),
    }).refine((data) => {
        return data.newPassword !== data.confirmNewPassword;
    }, {
        message: (0, index_js_2.getErrorMessage)("confirmPassword", lang),
        path: ["confirmNewPassword"]
    })
};
