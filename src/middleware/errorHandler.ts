import type { Request, Response, NextFunction } from 'express';
import z, { ZodError } from 'zod';

export class AppError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Not Found') {
    super(message, 404);
  }
}
/**
 * Handle errors
 * @param error - The error to handle
 * @param request - The request object
 * @param response - The response object
 * @param next - The next function
 */
export const errorHandler = (
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction
) => {
  if (error instanceof SyntaxError) {
    return response.status(400).json({
      error: {status: 400, message: 'Invalid JSON' },
    });
  }

  if (error instanceof ZodError) {
    const details = error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));

    return response.status(400).json({
      error: {
        status: 400,
        message: 'Validation failed',
        details,
      },
    });
  }

  if (error instanceof AppError) {
    return response.status(error.status).json({
      error: {
        status: error.status,
        message: error.message,
      },
    });
  }

  console.error(error);
  return response.status(500).json({ success: false, message: 'Server Error' });
};
