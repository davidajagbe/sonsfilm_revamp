import type { ObjectId } from "mongoose";
export interface RegisterDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userName?: string;
  phoneNumber: string;
  role?: string;
  [key: string]: any;
}

export interface LoginDTO {
  email: string;
  password: string;
  userId: ObjectId | string;
  [key: string]: any;
}

export interface OTPData {
  email: string;
  otp: string;
}

export interface ResetPasswordDTO {
  email: string;
  otp: string;
  password: string;
}
