import { AuthForm } from '@/features/auth/components/auth-form';
import { MemberPanel } from '@/features/auth/components/member-panel';
import { safeRedirect } from '@/features/auth/redirect';

export default async function LoginPage({ searchParams }: PageProps<'/login'>) {
  const { next } = await searchParams;
  return (
    <div className="grid items-start gap-10 md:grid-cols-2">
      <AuthForm mode="login" next={safeRedirect(next)} />
      <MemberPanel />
    </div>
  );
}
