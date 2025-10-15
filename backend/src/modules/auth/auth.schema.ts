import { z } from "zod";

export class AuthSchemas {
  static register = z
    .object({
      userName: z
        .string({ error: "Username is required" })
        .min(2, "Username must be at least 2 characters long"),

      lastName: z
        .string({ error: "Last name is required" })
        .min(2, "Last name must be at least 2 characters long"),
      
      firstName: z
        .string({ error: "First name is required" })
        .min(2, "First name must be at least 2 characters long"),

      phoneNumber: z
        .string({ error: "Phone number is required" })
        .regex(
          /^(0)(7|8|9){1}(0|1){1}[0-9]{8}$/,
          "Please provide a valid Nigerian phone number"
        ),

      email: z.email("Please provide a valid email address"),

      password: z
        .string({ error: "Password is required" })
        .min(8, "Password must be at least 8 characters long"),
    })
    .strict();

  static login = z
    .object({
      email: z
        .email("Please provide a valid email address"),
      password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
      })
    .strict();
  static verifyOTP = z
    .object({
      email: z
        .email("Please provide a valid email address"),
      otp: z
        .string()
        .min(4, "OTP must be at least 4 characters long")
    })
    .strict();
  static sendOTP = z
    .object({
      email: z
        .email("Please provide a valid email address")
      })
    .strict();
  static forgotPassword = z
    .object({
      email: z
        .email("Please provide a valid email address")
    })
    .strict();

  static resetPassword = z
    .object({
      email: z
        .email("Please provide a valid email address"),
      otp: z
        .string()
        .min(4, "OTP must be at least 4 characters long"),
      password: z
        .string()
        .min(5, "Password must be at least 5 characters long"),
    })
    .strict();
}