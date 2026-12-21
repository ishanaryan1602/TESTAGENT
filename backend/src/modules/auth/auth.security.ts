import { compare, hash } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../../shared/errors';
import type { PasswordHasher, TokenService } from './auth.types';

const BCRYPT_ROUNDS = 10;

export class BcryptPasswordHasher implements PasswordHasher {
  hash(password: string): Promise<string> {
    return hash(password, BCRYPT_ROUNDS);
  }

  compare(password: string, passwordHash: string): Promise<boolean> {
    return compare(password, passwordHash);
  }
}

export class JwtTokenService implements TokenService {
  constructor(
    private readonly secret: string,
    private readonly expiresInSeconds: number,
  ) {}

  sign(userId: string): string {
    return jwt.sign({}, this.secret, { subject: userId, expiresIn: this.expiresInSeconds });
  }

  verify(token: string): string {
    try {
      const payload = jwt.verify(token, this.secret);
      if (typeof payload !== 'string' && typeof payload.sub === 'string') return payload.sub;
    } catch {
      // Falls through to the same error for expired, malformed and tampered tokens.
    }
    throw new UnauthorizedError('Invalid or expired token');
  }
}
