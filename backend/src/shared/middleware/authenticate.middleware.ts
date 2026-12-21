import type { RequestHandler } from 'express';
import { UnauthorizedError } from '../errors';

export interface TokenVerifier {
  /** Returns the user id inside the token, or throws UnauthorizedError. */
  verifyToken(token: string): string;
}

/** Reads "Authorization: Bearer <token>" and puts the user id on res.locals. */
export function createAuthenticate(verifier: TokenVerifier): RequestHandler {
  return (req, res, next) => {
    const header = req.header('authorization');
    const token = header?.startsWith('Bearer ') ? header.slice('Bearer '.length) : undefined;

    if (!token) {
      next(new UnauthorizedError());
      return;
    }

    try {
      res.locals.userId = verifier.verifyToken(token);
      next();
    } catch (error) {
      next(error);
    }
  };
}
