"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("../../common/index.js");
const db_repo_1 = require("../../database/db.repo");
const user_model_js_1 = require("../../database/model/user.model.js");
class AuthService {
    authRepo;
    constructor() {
        this.authRepo = new db_repo_1.DatabaseRepo(user_model_js_1.userModel);
    }
    async signup(body) {
        let { name, email, age, password, role, gender, phoneNumber } = body;
        await this.authRepo.exists({ filter: { email } });
        let passHash = await (0, index_js_1.generateHash)({ plaintext: password });
        let result = await this.authRepo.create({ data: { name, email, age, password: passHash, role, gender, phoneNumber } });
        index_js_1.OTP.sendOTP({ userId: String(result._id), recipients: { to: email }, purpose: "Verify Acount", });
        return { message: "User Signup Successfuly\nOTP send to email", data: result.toJSON() };
    }
    async verifyAccount(body) {
        let { email, otp } = body;
        let user = await this.authRepo.exists({ filter: { email } });
        if (user.isVerived)
            throw new index_js_1.BadRequestException({ message: "User Already Verified" });
        index_js_1.OTP.confirmOTP({ otp, userId: String(user._id) });
        user.isVerived = true;
        return { message: "User Verified Done" };
    }
    async resendOtp(body) {
        let { email } = body;
        let user = await this.authRepo.exists({ filter: { email } });
        index_js_1.OTP.sendOTP({ userId: String(user._id), recipients: { to: email }, purpose: "OTP Verification", });
        return { message: "OTP send to email Successfuly" };
    }
    async login(body, issuer) {
        let { email, password } = body;
        let user = await this.authRepo.exists({ filter: { email } });
        let isMatched = await (0, index_js_1.compareHash)({ plaintext: password, hashText: user.password });
        if (!isMatched)
            throw new index_js_1.BadRequestException({ message: "Password Wrong" });
        let { accessToken, refreshToken } = (0, index_js_1.generateToken)({ user, issuer });
        return { message: "Login Successfuly", data: { accessToken, refreshToken } };
    }
    async rotateToken(body, issuer) {
        let accessToken = (0, index_js_1.rotateToken)({ refreshToken: body.refreshToken, issuer });
        return { data: accessToken };
    }
    async forgetPassword(body) {
        let user = await this.authRepo.exists({ filter: { email: body.email } });
        index_js_1.OTP.sendOTP({ userId: String(user.email), recipients: { to: user.email }, purpose: "Change Password Verification", });
        return { message: "OTP send to email Successfuly\nCheck Your Email" };
    }
    async confirmforgetPassword(body, issuer) {
        let user = await this.authRepo.exists({ filter: { email: body.email } });
        index_js_1.OTP.confirmOTP({ otp: body.otp, userId: String(user._id) });
        (0, index_js_1.newToken)({ user, issuer, sub: "Forget Password" });
        return { message: "OTP Correct" };
    }
    async newPassword(body) {
        let user = await this.authRepo.exists({ filter: { email: body.email } });
        await (0, index_js_1.confirmNewToken)({ user, token: body.token });
        user.password = await (0, index_js_1.generateHash)({ plaintext: body.newPassword });
        user.save();
        return { message: "Password Updated Successfuly" };
    }
    async resetPassword(user, body) {
        let { oldPassword, newPassword } = body;
        let isMatched = (0, index_js_1.compareHash)({ plaintext: oldPassword, hashText: user.password });
        if (!isMatched)
            throw new index_js_1.BadRequestException({ message: "Old Password Is Wrong" });
        let passHash = await (0, index_js_1.generateHash)({ plaintext: newPassword });
        await this.authRepo.updateOne({ filter: { email: user.email }, data: { password: passHash } });
        return { message: "Password Added Successfuly" };
    }
}
exports.default = new AuthService();
