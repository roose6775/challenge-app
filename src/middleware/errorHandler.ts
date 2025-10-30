import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";

function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (error instanceof AppError) {
    return res
      .status(error.statusCode)
      .json({ success: false, error: error.message, cause: error.cause });
  }

  return res.status(500).json({
    success: false,
    error: (error as Error).message || "Internal Server Error",
  });
}

export default errorHandler;
