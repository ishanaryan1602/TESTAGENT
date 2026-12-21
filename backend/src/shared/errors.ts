import { StatusCodes } from 'http-status-codes';

export interface ErrorDetail {
  field?: string;
  issue: string;
}

/** Base class for every error we expect. The error handler turns it into the failure response. */
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: ErrorDetail[],
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(StatusCodes.NOT_FOUND, 'NOT_FOUND', message);
  }
}

export class ValidationError extends AppError {
  constructor(details: ErrorDetail[], message = 'Invalid request') {
    super(StatusCodes.BAD_REQUEST, 'VALIDATION_ERROR', message, details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(StatusCodes.UNAUTHORIZED, 'UNAUTHORIZED', message);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(StatusCodes.CONFLICT, 'CONFLICT', message);
  }
}
