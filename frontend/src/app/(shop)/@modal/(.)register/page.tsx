import { AuthForm } from '@/features/auth/components/auth-form';
import { AuthModal } from '@/features/auth/components/auth-modal';
import { safeRedirect } from '@/features/auth/redirect';

export default async function RegisterModal({ searchParams }: PageProps<'/register'>) {
  const { next } = await searchParams;
  return (
    <AuthModal>
      <AuthForm mode="register" next={safeRedirect(next)} modal />
    </AuthModal>
  );
}
