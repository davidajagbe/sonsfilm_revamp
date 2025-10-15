import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import type { ZodIssue, ZodTypeAny } from "zod";

// Helper to format Zod issues into a consistent shape
const formatZodIssues = (error: ZodError<unknown>) =>
  error.issues.map((issue: ZodIssue) => ({
    field: issue.path.length ? issue.path.join(".") : undefined,
    message:
      issue.code === "unrecognized_keys"
        ? `Unrecognized key(s): ${issue.keys?.join(", ")}`
        : issue.message,
  }));

/**
 * Validate request body using a Zod schema.
 * Uses safeParse to avoid throwing and to return typed parsed data.
 */
export const validateBody = (schema: ZodTypeAny) => (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const result = schema.safeParse(req.body);

  if (result.success) {
    // Attach the parsed/coerced data back to req.body so downstream handlers
    // receive properly typed values (e.g. numbers coerced from strings).
    req.body = result.data as any;
    return next();
  }

  const errors = formatZodIssues(result.error);
  console.log({ validationErrors: errors });

  return void res.status(422).json({
    success: false,
    status: "Validation Error",
    status_code: 422,
    errors,
  });
};

/**
 * Validate route params using a Zod schema.
 * Parsed params are attached back to req.params.
 */
export const validateParams = (schema: ZodTypeAny) => (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const result = schema.safeParse(req.params);

  if (result.success) {
    req.params = result.data as any;
    return next();
  }

  const errors = formatZodIssues(result.error);
  console.log({ paramValidationErrors: errors });

  return void res.status(400).json({
    success: false,
    status: "Invalid Params",
    status_code: 400,
    errors,
  });
};

/**
 * Validate query parameters using a Zod schema.
 * Parsed query values are attached back to req.query.
 */
export const validateQuery = (schema: ZodTypeAny) => (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const result = schema.safeParse(req.query);

  if (result.success) {
    req.query = result.data as any;
    return next();
  }

  const errors = formatZodIssues(result.error);
  console.log({ queryValidationErrors: errors });

  return void res.status(400).json({
    success: false,
    status: "Invalid Query Parameters",
    status_code: 400,
    errors,
  });
};
