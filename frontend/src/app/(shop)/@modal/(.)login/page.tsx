import { AuthForm } from '@/features/auth/components/auth-form';
import { AuthModal } from '@/features/auth/components/auth-modal';
import { safeRedirect } from '@/features/auth/redirect';

export default async function LoginModal({ searchParams }: PageProps<'/login'>) {
  const { next } = await searchParams;
  return (
    <AuthModal>
      <AuthForm mode="login" next={safeRedirect(next)} modal />
    </AuthModal>
  );
}
