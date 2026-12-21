import { AuthForm } from '@/features/auth/components/auth-form';
import { safeRedirect } from '@/features/auth/redirect';

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const { next } = await searchParams;
  return <AuthForm mode="login" next={safeRedirect(next)} />;
}
