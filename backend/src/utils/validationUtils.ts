import mongoose from "mongoose";
import { createHash } from "crypto";
import { ApiError } from "./responseHandler";

// Hash password
export async function hashPassword(password: string): Promise<string> {
  if (!password) {
    throw ApiError.badRequest("Please provide a password");
  }
  const hashedPassword = await Bun.password.hash(password, {
    algorithm: "bcrypt",
    cost: 10,
  });
  return hashedPassword;
}

// Compares password
export async function comparePassword(
  incomingPassword: string,
  existingPassword: string
): Promise<void> {
  if (!incomingPassword || !existingPassword) {
    throw ApiError.badRequest("Please provide a password");
  }
  const isMatch = await Bun.password.verify(incomingPassword, existingPassword);
  if (!isMatch) {
    throw ApiError.unauthorized("Unauthorized");
  }
}
export async function hashOTP(otpCode: string) {
  if (!otpCode) {
    throw ApiError.badRequest("Please provide a password");
  }
  const hashedOTP = await Bun.password.hash(otpCode, {
    algorithm: "bcrypt",
    cost: 10,
  });
  return hashedOTP;
}

export async function compareOTP(incomingOTP: string, existingOTP: string) {
  if (!incomingOTP || !existingOTP) {
    throw ApiError.badRequest("Please provide an OTP");
  }
  const isMatch = await Bun.password.verify(incomingOTP, existingOTP);
  if (!isMatch) {
    throw ApiError.unauthorized("OTP incorrect");
  }
}

export function sha256String(input: string) {
  return createHash("sha256").update(input).digest("hex");
}


// Checks if an id is a valid mongoose Id
export function validateMongoId(id: string): void {
  const isValid = mongoose.isValidObjectId(id);
  if (!isValid) {
    throw ApiError.badRequest("Invalid Id");
  }
}
