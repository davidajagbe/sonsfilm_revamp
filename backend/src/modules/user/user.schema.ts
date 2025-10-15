import * as z from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

// Extend Zod with OpenAPI
extendZodWithOpenApi(z);

export class userSchema{
  static create = z
    .object({
      userName: z
        .string()
        .min(2, "First name must be at least 2 characters long")
        .openapi({ example: "John" }),

      // Accept `firstName` coming from some clients. We'll map it to `userName`
      // in the registration logic if present.
      firstName: z
        .string()
        .min(2, "First name must be at least 2 characters long")
        .optional()
        .openapi({ example: "John" }),

      lastName: z
        .string()
        .min(2, "Last name must be at least 2 characters long")
        .openapi({ example: "Doe" }),

      email: z
        .email("Please provide a valid email address")
        .openapi({ example: "john.doe@example.com" }),

      password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .openapi({ example: "securePassword123" }),

      phoneNumber: z
      .string({ error: "Phone number is required" })
      .regex(
        /^(0)(7|8|9){1}(0|1){1}[0-9]{8}$/,
        "Please provide a valid Nigerian phone number"
      ).openapi({example:"pass12345"}),
    })
    .strict();
  
  static update = this.create.partial();

  static updatePassword = z
    .object({
      oldPassword: z.string().openapi({ example: "oldPassword123" }),
      newPassword: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .openapi({ example: "newPassword123" }),
    });
};