import User from "../user/user.model.js";
import OTP from "../otp/otp.model.js";
import type {
  LoginDTO,
  OTPData,
  RegisterDTO,
  ResetPasswordDTO,
} from "./auth.interface.js";
import UserService from "../user/user.service.js";
import { comparePassword, hashPassword } from "../../utils/validationUtils.js";
import { ApiError, ApiSuccess } from "../../utils/responseHandler.js";
import { generateToken } from "../../config/token.js";
import { mailService } from "../../services/mail.service.js";
import type { ObjectId } from "mongoose";
import autoBind from "auto-bind";
import { UserRolesEnum } from "../user/user.interface.js";
import UserDto from "../user/user.dto.js";
import type { IUser } from "../user/user.interface.js";
export class AuthService {
  private userService = new UserService();
  constructor() {
    autoBind(this);
  }
  private userPayload(user: IUser) {
    return new UserDto(user);
  }
  
  public async register(userData: RegisterDTO) {
    console.log({ userData }); 
    const { password, email } = userData;
    await this.userService.checkIfUserExists(email);
    const hashedPassword = await hashPassword(password);

    const userName = (userData as any).userName || (userData as any).firstName;
    const userPayload = { ...userData, userName, password: hashedPassword };
    const user = new User(userPayload);
    await user.save();

    const emailInfo = await mailService.sendOTPViaEmail(
      user.email,
      user.userName || "-"
    );
    user.password = undefined;

    console.log({ emailInfo });
    return ApiSuccess.created(
      `Your account has been successfully created. Please verify the OTP sent to ${emailInfo.envelope.to} to complete your registration.`,
      { user }
    );
  }

  public async login(userData: LoginDTO) {
    const {email, password} = userData;
    const user = await this.userService.findUserByEmail(email);
    await comparePassword(password, user.password as string);

    if (!user.isVerified) {
      throw ApiError.forbidden("Email Not Verified");
    }
    const token = generateToken({
      userId: user._id,
      passwordVersion: user.passwordVersion,
    });

    const payload = this.userPayload(user);

    return ApiSuccess.ok("Login Successful", {
      user: payload,
      token,
    });
  }

  public async sendOTP({ email }: { email: string }) {
    const user = await this.userService.findUserByEmail(email);
    if (user.isVerified) {
      return ApiSuccess.ok("User Already Verified");
    }

    const emailInfo = await mailService.sendOTPViaEmail(
      user.email,
      ""
      //   user.firstName
    );

    return ApiSuccess.ok(`OTP has been sent to ${emailInfo.envelope.to}`);
  }

  public async verifyOTP({ email, otp }: OTPData) {
    const user = await this.userService.findUserByEmail(email);
    if (user.isVerified) {
      return ApiSuccess.ok("User Already Verified");
    }
    const otpExists = await OTP.findOne({ email, otp });
    if (!otpExists) {
      throw ApiError.badRequest("Invalid or Expired OTP");
    }
    user.isVerified = true;
    await user.save();
    return ApiSuccess.ok("Email Verified");
  }

  public async forgotPassword({ email }: { email: string }) {
    const userProfile = await this.userService.findUserByEmail(email);
    const emailInfo = await mailService.sendOTPViaEmail(userProfile.email, "");
    return ApiSuccess.ok(`OTP has been sent to ${emailInfo.envelope.to}`);
  }

  public async resetPassword({ email, otp, password }: ResetPasswordDTO) {
    const user = await this.userService.findUserByEmail(email);
    const otpExists = await OTP.findOne({ email, otp });
    if (!otpExists) {
      throw ApiError.badRequest("Invalid or Expired OTP");
    }
    user.password = await hashPassword(password);
    // Increment passwordVersion to invalidate existing tokens tied to old password
    if (typeof (user as any).passwordVersion === "number") {
      (user as any).passwordVersion = ((user as any).passwordVersion || 0) + 1;
    } else {
      (user as any).passwordVersion = 1;
    }

    await user.save();
    return ApiSuccess.ok("Password Updated");
  }
}

export const authService = new AuthService();
