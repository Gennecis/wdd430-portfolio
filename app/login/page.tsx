import type { Metadata } from 'next';
import { LoginForm } from '@/components/login-form';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to manage the projects in this portfolio.',
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <main className="max-w-sm mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Sign In</h1>
      <LoginForm />
    </main>
  );
}
