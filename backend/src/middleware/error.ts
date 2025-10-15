import type {
	ErrorRequestHandler,
	NextFunction,
	Request,
	Response,
} from "express";
import { env } from "../config/env.config";
import logger from "../utils/logger";

export const errorMiddleware: ErrorRequestHandler = (
	err: unknown,
	req: Request,
	res: Response,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
): void => {
	if (env.NODE_ENV !== "production") {
		if (err instanceof Error) {
			logger.fatal(err.stack || err.message);
		} else {
			logger.fatal("Unknown error type thrown", err);
		}
	}

		if (err instanceof Error && "status_code" in (err as any)) {
		const apiErr = err as any;
		const status_code: number = apiErr.status_code;
		const message: string = apiErr.message;
		const statusText: string = apiErr.status;

		return void res.status(status_code).json({
			success: false,
			status: statusText,
			status_code,
			message,

			stack: env.NODE_ENV === "production" ? undefined : apiErr.stack,
		});
	}

	const anyErr = err as any;
	// Example: handle Mongo “duplicate key” (11000)
	if (anyErr.code === 11000 && anyErr.keyValue) {
		const status_code = 409;
		let message =
			env.NODE_ENV === "production" ? "Conflict" : "Duplicate key error";
		if (anyErr.keyValue.email) {
			message = "User with this email already exists";
		}
		return void res.status(status_code).json({
			success: false,
			status: "Conflict",
			status_code,
			message,
			stack: env.NODE_ENV === "production" ? undefined : anyErr.stack,
		});
	}


	const fallbackMessage =
		(err instanceof Error && err.message) || "Internal Server Error";
	return void res.status(500).json({
		success: false,
		status: "Error",
		status_code: 500,
		message: fallbackMessage,
		stack: env.NODE_ENV === "production" ? undefined : (err as any).stack,
	});
};
