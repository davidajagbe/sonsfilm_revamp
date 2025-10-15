import mongoose, { Document, Schema } from "mongoose";

interface IOTP extends Document {
  email: string;
  otp: string;
  createdAt: Date;
  expiresAt:Date;
}

const otpSchema: Schema<IOTP> = new Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 5 * 60 * 1000),
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300, // The document will be automatically deleted after 5 minutes (300 seconds)
  },
  
});

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });


const OTP = mongoose.model<IOTP>("OTP", otpSchema);

export default OTP;
