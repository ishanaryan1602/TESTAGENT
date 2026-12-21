import { z } from 'zod';

const email = z.string().trim().toLowerCase().pipe(z.email());
// bcrypt ignores everything after 72 bytes, so longer passwords would be silently cut.
const password = z.string().min(8).max(72);

export const registerBody = z.object({
  email,
  name: z.string().trim().min(1).max(100),
  password,
});

export const loginBody = z.object({ email, password: z.string().min(1).max(72) });

export type RegisterInput = z.infer<typeof registerBody>;
export type LoginInput = z.infer<typeof loginBody>;
