import { z } from 'zod';

const email = z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address'));
// bcrypt ignores everything after 72 bytes, so longer passwords would be silently cut.
const password = z.string().min(8, 'Use at least 8 characters').max(72, 'Use at most 72 characters');

export const registerBody = z.object({
  email,
  name: z.string().trim().min(1, 'Enter your name').max(100, 'Use at most 100 characters'),
  password,
});

export const loginBody = z.object({
  email,
  password: z.string().min(1, 'Enter your password').max(72, 'Use at most 72 characters'),
});

export type RegisterInput = z.infer<typeof registerBody>;
export type LoginInput = z.infer<typeof loginBody>;
