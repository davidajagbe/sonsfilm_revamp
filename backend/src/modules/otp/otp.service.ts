import autoBind from "auto-bind";
import generateOTP from "../../utils/generateOTP";
import {hashOTP,compareOTP} from "../../utils/validationUtils";
import { ApiError } from "../../utils/responseHandler";
import Otp  from "./otp.model";

export class OtpService {
  constructor() {
    autoBind(this);
  }

  public issueOTP = async (email: string) => {
    // Delete any old OTPs for this email
    await Otp.deleteMany({ email });

    // Generate and hash OTP
    const otp = generateOTP();
    const hashedOTP = await hashOTP(otp);

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // Upsert OTP (create new if none exists, otherwise update)
    const record = await Otp.findOneAndUpdate(
      { email },
      { otp: hashedOTP, expiresAt },
      { new: true, upsert: true }
    );

    if (!record) {
      throw ApiError.badRequest("OTP not processed");
    }

    return { otp };
  };

  public verifyOTP = async (otp: string, email: string) => {
    const record = await Otp.findOne({ email });

    if (!record || record.expiresAt < new Date()) {
      throw ApiError.badRequest("Expired or missing OTP");
    }

    await compareOTP(otp, record.otp);
    return true;
  };
}
