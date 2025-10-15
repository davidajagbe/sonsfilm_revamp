import jwt, { type SignOptions, type VerifyOptions, type JwtPayload } from "jsonwebtoken";
import { env } from "./env.config.js";
import { ApiError } from "../utils/responseHandler.js";
import type { AuthenticatedUser } from "../modules/user/user.interface.js";
import crypto from "crypto";
interface CustomJwtPayload extends JwtPayload, AuthenticatedUser {}

interface TokenPayload {
  [key: string]: any;
}

const JWT_SECRET = env.JWT_SECRET;
const JWT_EXPIRES = 24 * 60 * 60; // 24 hours

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in the environment variables.");
}

export const generateToken = (payload: TokenPayload): string => {
  const options: SignOptions = { expiresIn: JWT_EXPIRES };
  return jwt.sign(payload, JWT_SECRET, options);
};

export const generateUserAccessToken = ({
  userId,
  passwordVersion,
}: {
  userId: string;
  passwordVersion: number | undefined;
}): string | null => {
  try {
    const token = jwt.sign(
      {id: userId, passwordVersion: passwordVersion},
      env.ACCESS_TOKEN_SECRET as string,
      {
        expiresIn: "10d",
      }
    );

    return token;
  } catch (error) {
    return null;
  }
};

interface AccessTokenPayload {
  id: string;
  passwordVersion: number;
  iat: number;
  exp: number;
}

export const verifyUserAccessToken = (
  token: string
): {id: string; passwordVersion: number} | null => {
  try {
    const decoded = jwt.verify(
      token,
      env.ACCESS_TOKEN_SECRET
    ) as AccessTokenPayload;

    return {id: decoded.id, passwordVersion: decoded.passwordVersion};
  } catch (error) {
    return null;
  }
};

export const verifyToken = (token: string): CustomJwtPayload => {
  const options: VerifyOptions = {};
  try {
    const payload = jwt.verify(token, JWT_SECRET, options) as CustomJwtPayload;
    return payload;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new ApiError(401, "Token Expired"); // Ensures synchronous error throwing
    }

    if (error instanceof jwt.JsonWebTokenError) {
      throw new ApiError(401, "Invalid Token");
    }

    throw error;
  }
};

export const generatePasswordResetToken = () => {
  const token = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
};

