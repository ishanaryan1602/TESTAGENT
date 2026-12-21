import { AuthForm } from '@/features/auth/components/auth-form';
import { safeRedirect } from '@/features/auth/redirect';

export default async function RegisterPage({ searchParams }: PageProps<'/register'>) {
  const { next } = await searchParams;
  return (
    <div className="mx-auto w-full max-w-md">
      <AuthForm mode="register" next={safeRedirect(next)} />
    </div>
  );
}
