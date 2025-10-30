export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number, cause?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.cause = cause;
  }
}

export class DatabaseError extends AppError {
  constructor(message = "Database error occurred", cause?: unknown) {
    super(message, 500, cause);
  }
}
