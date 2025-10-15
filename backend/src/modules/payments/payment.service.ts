import fs from "fs";
import path from "path";
import { env } from "../../config/env.config";
import { generateUserAccessToken } from "../../config/token";
import User from "../user/user.model";
import { mailService } from "../../services/mail.service";
import OTP from "../otp/otp.model";
import generateOTP from "../../utils/generateOTP";
import { ApiSuccess, ApiError } from "../../utils/responseHandler";
import type { Types } from "mongoose";
import type { PaymentInterface, RequestWithSlip } from "./payment.interface";

export class PaymentService {
  constructor() {}

  public async getMembershipStatus(userId: string) {
    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");
    return ApiSuccess.ok("Membership status fetched", { membershipStatus: user.membershipStatus });
  }

  public async checkout(
    userId: Types.ObjectId,
    payload:PaymentInterface, 
    files:RequestWithSlip["files"] 
  ) {
  
    const {
      service,
      amount,
      slipUrl,
    } = payload;

    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    let slipPath:string | undefined;
    if (!files || !files.slip) {
      throw ApiError.badRequest("No CV file uploaded");
    }
    if (files && files.slip) {
      const slipFile = files.slip;
      // slipFile may be an array or single file
      const fileObj = Array.isArray(slipFile) ? slipFile[0] : slipFile;
      if(!fileObj){
        throw ApiError.notFound("File Obj not found")
      }
      const userDir = path.join(process.cwd(), "uploads", "payment-slips", String(userId));
      if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });

      const filename = `${Date.now()}-${fileObj.name}`;
      const dest = path.join(userDir, filename);
      // fileObj.mv is provided by express-fileupload
      await new Promise((resolve, reject) => {
        fileObj.mv(dest, (err: any) => {
          if (err) return reject(err);
          resolve(undefined);
        });
      });
      slipPath = dest;
    }
    // Create an activation token for the user
    const token = generateUserAccessToken({ userId: String(userId), passwordVersion: user.passwordVersion });

    // Optionally generate an OTP for verification (frontend may call verify OTP)
    await OTP.findOneAndDelete({ email: user.email });
    const otp = generateOTP();
    await OTP.create({ email: user.email, otp });
    
    // Send activation email with token and slip info
    if (slipPath) {
      const uploadsRoot = path.join(process.cwd(), "uploads");
      // Compute relative path like payment-slips/<userId>/file.ext
      const relative = path.relative(uploadsRoot, slipPath).split(path.sep).join("/");
      slipUrl = `${env.CLIENT_BASE_URL.replace(/\/$/, "")}/uploads/${relative}`;
    }
    // Use fixed membership fee (₦60,500)
    const FIXED_AMOUNT = 60500;

    // Persist lastPayment on the user (optional lightweight DTO)
    user.set("lastPayment", {
      amount: FIXED_AMOUNT,
      slipUrl: slipUrl,
      status: "PENDING",
      createdAt: new Date(),
    });
    await user.save();

    await mailService.sendActivationEmail(
      user.email, 
      user.userName || user.firstName || "User", 
      token, { 
        slipUrl, 
        service: service, 
        amount: FIXED_AMOUNT 
      }
    );

    return ApiSuccess.created("Checkout received. Activation email sent.", { tokenSent: true });
  }
};