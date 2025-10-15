import type { ObjectId, Types } from "mongoose";
import { ApiError, ApiSuccess } from "../../utils/responseHandler";
import { hashPassword } from "../../utils/validationUtils";
import type { RegisterDTO } from "../auth/auth.interface";
import { membershipStatusEnum, type AuthenticatedUser, type IUser } from "./user.interface";
import User from "./user.model";
import autoBind from "auto-bind";
import { mailService } from "../../services/mail.service.js";
import UserDto from "./user.dto";
import { verifyUserAccessToken } from "../../config/token.js";
import { omitFields } from "../../utils/helper.js";
export class UserService {

  constructor() {
    autoBind(this);
  }

  public async createUser(userData: RegisterDTO) {
    const { password, email, phoneNumber, userName, firstName,lastName } = userData;
    await this.checkIfUserExists(email);
    const hashedPassword = await hashPassword(password);

    const user = new User({
      userName,
      firstName,
      lastName,
      phoneNumber,
      email,
      password: hashedPassword,
    });

    const emailInfo = await mailService.sendOTPViaEmail(user.email, firstName);
    await user.save();
    const userDto = new UserDto(user);
    return ApiSuccess.created(
      `Registration Successful, OTP has been sent to ${emailInfo.envelope.to}`,
      userDto
    );
  }

  public async update(id: string, dto:Partial<UserDto>, user:AuthenticatedUser ){
    const sanitizedDto = omitFields(dto as any, ["email", "isDeleted"]);
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: sanitizedDto },
      { new: true, runValidators: true, context: "query" }
    );

    if (!updatedUser) throw ApiError.notFound("User not found");
    return ApiSuccess.ok("Client updated successfully", { updatedUser });
  };

  public async findUserByEmail(email: string): Promise<IUser> {
  const user = await User.findOne({ email }).select("+password");
    if (!user) {
      throw ApiError.notFound("No user with this email");
    }
    return user;
  }

  // public async findUserByEmail(email: string): Promise<IUser> {
  //   const raw = String(email || "").trim();
  //   const normalized = raw.toLowerCase();
  //   console.debug("[UserService] findUserByEmail -> input:", raw, "normalized:", normalized);

  //   // Try exact match first
  //   let user = await User.findOne({ email: normalized }).select(
  //     "+password firstName lastName email _id role isVerified isActive passwordVersion membershipStatus lastPayment"
  //   );

  //   // Fallback: case-insensitive lookup (handles unexpected casing or stored variants)
  //   if (!user) {
  //     const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  //     user = await User.findOne({ email: { $regex: `^${escaped}$`, $options: "i" } }).select(
  //       "+password firstName lastName email _id role isVerified isActive passwordVersion membershipStatus lastPayment"
  //     );
  //   }

  //   console.debug("[UserService] findUserByEmail -> db result:", !!user);
  //   if (!user) {
  //     throw ApiError.notFound("No user with this email");
  //   }

  //   return user;
  // }

  public async getMe(userId:Types.ObjectId | string) {
    const user = await this.findUserById(userId);
    const me = User.create(user);
    return ApiSuccess.ok("User retrieved successfully", me);
  }
  public async findUserById(userId: Types.ObjectId | string){
    const user = await User.findById(userId);

    if (!user) {
      throw ApiError.notFound("User Not Found");
    }

    return ApiSuccess.ok("User retrieved successfully", user);
  }

  public async findUser(type: "id" | "email", value: Types.ObjectId | string) {
    if (type === "id") {
    return await User.findById(value);
    } else if (type === "email") {
    return await User.findOne({ email: value });
    }
    return null;
  }
  public async checkIfUserExists(email: string): Promise<void> {
    const user = await User.findOne({ email });

    if (user) {
      throw ApiError.badRequest("User with this email exists");
    }
  }
  public async activateAccount(token: string): Promise<IUser> {
    if(!token){
      throw ApiError.notFound("Error verifying email link")
    }
    const decoded = verifyUserAccessToken(token);
    if (!decoded) {
      throw ApiError.unauthorized("Invalid or expired activation token");
    }

    // Use the decoded id directly with findById
    const user = await User.findById(decoded.id);
    if (!user) {
      throw ApiError.notFound("User not found");
    }

    if (user.membershipStatus === membershipStatusEnum.ACTIVE) {
      throw ApiError.badRequest("Account already activated");
    }

    user.membershipStatus = membershipStatusEnum.ACTIVE;
    await user.save();

    // Return a consistent ApiSuccess result
    const userDto = new UserDto(user as any);
    return ApiSuccess.ok("Account activated", { user: userDto }) as any;
  }
  async logout(userId: Types.ObjectId){
    const user = await this.findUserById(userId);
    if (!user) {
      throw ApiError.notFound("User not found");
    }
    return ApiSuccess.ok("Logout Successful");
  }

  public async softDeleteUser(id: string) {
    const user = await User.findByIdAndUpdate(
      id, 
      { isDeleted: true }, 
      { new: true }
    );
    if (!user) throw ApiError.notFound("Client not found");
    return ApiSuccess.ok("Client soft-deleted successfully", { user });
  };

  public async hardDelete(id: string) {
		const result = await User.findByIdAndDelete(id);
		if (!result) throw ApiError.notFound("User not found");
		return ApiSuccess.ok("Client hard-deleted successfully", {});
	}
}

export default UserService;
