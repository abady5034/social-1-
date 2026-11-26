"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const index_1 = require("../../common/index");
const userSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    age: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: index_1.RoleEnum,
        default: index_1.RoleEnum.user
    },
    gender: {
        type: Number,
        enum: index_1.GenderEnum
    },
    phoneNumber: {
        type: String,
        required: false
    },
    isVerived: {
        type: Boolean,
        default: false
    },
    provider: {
        type: Number,
        enum: index_1.ProviderEnum,
        default: index_1.ProviderEnum.system
    },
    profileImage: {
        type: String,
        default: undefined,
    },
    coverImage: {
        type: [String],
        default: undefined,
    },
}, {
    timestamps: true,
    strict: true,
});
exports.userModel = mongoose_1.default.model("user", userSchema);
