import { handleAuth } from '@/features/auth/server';

export const POST = (req: Request) => handleAuth(req, 'register');
