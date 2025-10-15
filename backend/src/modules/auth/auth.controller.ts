import type { Request, Response } from "express";
import { AuthService } from "./auth.service.js";
import type { AuthenticatedUser } from "../user/user.interface.js";
import autoBind from "auto-bind"
import { env } from "../../config/env.config.js";
import UserService from "../user/user.service.js";
import type { LoginDTO } from "./auth.interface.js";

export class AuthController {
  private authService = new AuthService();
  constructor() {
    autoBind(this);
  }
  private userService = new UserService();

  public async register(req: Request, res: Response) {
    console.log("Register endpoint hit");
    const userData = req.body;
    const result = await this.authService.register(userData);
    res.status(201).json(result);
  }


  // public async login(req: Request, res: Response) {
  //   const userData = req.body;
  //   const result = await this.authService.login(userData);
  //   // Debug: log token/result to help diagnose undefined cookie value
  //   console.debug('[AuthController] login result:', JSON.stringify(result));
  //   console.debug('[AuthController] token value:', (result as any).data?.token);

  //   res.cookie("accessToken", (result as any).data?.token, {
  //     httpOnly: true,
  //     secure: env.NODE_ENV === "production",
  //     sameSite: "none",
  //     maxAge: 1000 * 60 * 60 * 24,
  //     path: "/",
  //   });
  //   res.status(200).json(result);
  // }

  public async login(req: Request, res: Response) {
    const userData = req.body as LoginDTO;
    const result = await this.authService.login(userData);
    res.cookie("accessToken", result.data.token, {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24,
      path: "/",
    });
    result.data.token = null as any;

    res.status(200).json(result);
  }


  // Send OTP
  public async sendOTP(req: Request, res: Response) {
    const { email } = req.body;
    const result = await this.authService.sendOTP({ email });
    res.status(200).json(result);
  }

  // Verify OTP
  public async verifyOTP(req: Request, res: Response) {
    const { email, otp } = req.body;
    const result = await this.authService.verifyOTP({ email, otp });
    res.status(200).json(result);
  }

  // Forgot password
  public async forgotPassword(req: Request, res: Response) {
    const { email } = req.body;
    const result = await this.authService.forgotPassword({ email });
    res.status(200).json(result);
  }

  // Reset password
  public async resetPassword(req: Request, res: Response) {
    const { email, otp, password } = req.body;
    const result = await this.authService.resetPassword({ email, otp, password });
    res.status(200).json(result);
  }
  public async logout(req: Request, res: Response): Promise<void> {
    const user = req.user as AuthenticatedUser;
    const result = await this.userService.logout(user.userId);
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });
    res.status(result.status_code).json(result);
  }
}
