import type{NextFunction, Request, Response} from "express";
import {asyncHandler} from "./http.middleware";
import {ApiError} from "../utils/responseHandler";
import {verifyToken} from "../config/token";
import {UserService} from "../modules/user/user.service";
import type {AuthenticatedUser} from "../modules/user/user.interface";
import User  from "../modules/user/user.model";

const isAuth = asyncHandler(

  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.cookies.accessToken;

    if (!authHeader) {
      throw ApiError.unauthorized("No Token Provided");
    }

    const token = authHeader;
    const payload = verifyToken(token as string);

    if (!payload || !payload.userId) {
      throw ApiError.unauthorized("Unauthorized");
    }

    const user = await new UserService().findUser("id", payload.userId);

    if (
      !user ||
      !user.isActive ||
      !user.isVerified ||
      user.password !== payload.password
    ) {
      throw ApiError.unauthorized("Session expired, please login again");
    }

    const userPayload: AuthenticatedUser = {
      userId: user.id,
      email: user.email,
      firstName: user.userName,
      lastName: user.lastName,
      role: user.role,
      isActive: user.isActive,
      isVerified: user.isVerified,
      isDeleted: user.isDeleted,
      phoneNumber: user.phoneNumber,
    };
    req.user = userPayload;
    next();
  }
);

export default isAuth;
