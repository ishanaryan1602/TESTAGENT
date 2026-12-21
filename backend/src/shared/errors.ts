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
