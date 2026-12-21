import jwt from 'jsonwebtoken';
import { describe, expect, it } from 'vitest';
import { UnauthorizedError } from '../../shared/errors';
import { BcryptPasswordHasher, JwtTokenService } from './auth.security';

const secret = 'a-test-secret-that-is-at-least-32-chars';

describe('BcryptPasswordHasher', () => {
  it('hashes a password and checks it again', async () => {
    const hasher = new BcryptPasswordHasher();
    const hash = await hasher.hash('correct-horse');

    expect(hash).not.toContain('correct-horse');
    expect(await hasher.compare('correct-horse', hash)).toBe(true);
    expect(await hasher.compare('wrong-horse', hash)).toBe(false);
  });
});

describe('JwtTokenService', () => {
  it('signs a token that verifies back to the user id', () => {
    const tokens = new JwtTokenService(secret, 60);

    expect(tokens.verify(tokens.sign('user-1'))).toBe('user-1');
  });

  it('rejects a token signed with another secret', () => {
    const forged = jwt.sign({}, 'another-secret-another-secret-123456', { subject: 'user-1' });

    expect(() => new JwtTokenService(secret, 60).verify(forged)).toThrow(UnauthorizedError);
  });

  it('rejects an expired token', () => {
    const expired = jwt.sign({}, secret, { subject: 'user-1', expiresIn: -10 });

    expect(() => new JwtTokenService(secret, 60).verify(expired)).toThrow(UnauthorizedError);
  });
});
