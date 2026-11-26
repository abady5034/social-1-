import { HydratedDocument } from "mongoose";
import { BadRequestException, compareHash, confirmNewToken, generateHash, generateToken, IUser, newToken, OTP, rotateToken } from "../../common/index.js";
import { DatabaseRepo } from "../../database/db.repo";
import { userModel } from "../../database/model/user.model.js";
import { VerifyAccountDTO } from "./DTO/verifyAccount.dto.js";
import { ResendOtpDTO } from "./DTO/resendOtp.dto.js";
import { LoginDTO } from "./DTO/login.dto.js";
import { RotateTokenDTO } from "./DTO/rotateToken.dto.js";
import { ConfirmResetPassword } from "./DTO/confirmResetPassword.dto.js";
import { ForgetPasswordDTO } from "./DTO/forgetPassword.dto.js";
import { NewPasswordDTO } from "./DTO/newPassword.dto.js";
import { ResetPasswordDTO } from "./DTO/resetPassword.dto.js";

class AuthService {
  private readonly authRepo: DatabaseRepo<IUser>;
  constructor() {
    this.authRepo = new DatabaseRepo<IUser>(userModel);
  }

  async signup(body: IUser) {
    let { name, email, age, password, bio, role, gender, phoneNumber } = body
    await this.authRepo.exists({ filter: { email } })
    let passHash = await generateHash({ plaintext: password })
    let result = await this.authRepo.create({ data: { name, email, age, bio, password: passHash, role, gender, phoneNumber } }) as HydratedDocument<IUser>
    OTP.sendOTP({ userId: String(result._id), recipients: { to: email }, purpose: "Verify Acount", })
    return { message: "User Signup Successfuly\nOTP send to email", data: result.toJSON() }
  }

  async verifyAccount(body: VerifyAccountDTO) {
    let { email, otp } = body
    let user = await this.authRepo.exists({ filter: { email } })
    if (user.isVerived) throw new BadRequestException({ message: "User Already Verified" })
    OTP.confirmOTP({ otp, userId: String(user._id) })
    user.isVerived = true
    return { message: "User Verified Done" }
  }

  async resendOtp(body: ResendOtpDTO) {
    let { email } = body;
    let user = await this.authRepo.exists({ filter: { email } })
    OTP.sendOTP({ userId: String(user._id), recipients: { to: email }, purpose: "OTP Verification", })
    return { message: "OTP send to email Successfuly" }
  }

  async login(body: LoginDTO, issuer: string) {
    let { email, password } = body
    let user = await this.authRepo.exists({ filter: { email } })
    let isMatched = await compareHash({ plaintext: password, hashText: user.password })
    if (!isMatched) throw new BadRequestException({ message: "Password Wrong" })
    let { accessToken, refreshToken } = generateToken({ user, issuer })
    return { message: "Login Successfuly", data: { accessToken, refreshToken } }
  }

  async rotateToken(body: RotateTokenDTO, issuer: string) {
    let accessToken = rotateToken({ refreshToken: body.refreshToken, issuer })
    return { data: accessToken }
  }

  async forgetPassword(body: ForgetPasswordDTO) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    OTP.sendOTP({ userId: String(user.email), recipients: { to: user.email }, purpose: "Change Password Verification", })
    return { message: "OTP send to email Successfuly\nCheck Your Email" }
  }

  async confirmforgetPassword(body: ConfirmResetPassword, issuer: string) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    OTP.confirmOTP({ otp: body.otp, userId: String(user._id) })
    newToken({ user, issuer, sub: "Forget Password" })
    return { message: "OTP Correct" }
  }

  async newPassword(body: NewPasswordDTO) {
    let user = await this.authRepo.exists({ filter: { email: body.email } })
    await confirmNewToken({ user, token: body.token })
    user.password = await generateHash({ plaintext: body.newPassword })
    user.save()
    return { message: "Password Updated Successfuly" }
  }

  async resetPassword(user: IUser, body: ResetPasswordDTO) {
    let { oldPassword, newPassword } = body
    let isMatched = compareHash({ plaintext: oldPassword, hashText: user.password })
    if (!isMatched) throw new BadRequestException({ message: "Old Password Is Wrong" })
    let passHash = await generateHash({ plaintext: newPassword })
    await this.authRepo.updateOne({ filter: { email: user.email }, data: { password: passHash } })
    return { message: "Password Added Successfuly" }
  }
}



export default new AuthService();
