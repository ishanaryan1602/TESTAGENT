import { AccountView } from '@/features/auth/components/account-view';

export default function AccountPage() {
  return (
    <div className="space-y-10 py-6">
      <h1 className="text-5xl font-extrabold uppercase md:text-7xl">My account</h1>
      <AccountView />
    </div>
  );
}
