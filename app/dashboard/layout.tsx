import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { auth } from '@/auth';
import { SignOutButton } from '@/components/sign-out-button';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Add, edit and delete the projects in this portfolio.',
  robots: { index: false },
};

/** Second check after proxy.ts, so nothing here renders without a session. */
async function OwnerOnly({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <>
      <nav aria-label="Dashboard" className="mb-8 flex flex-wrap items-center gap-4 border-b border-gray-200 pb-3">
        <Link href="/dashboard/projects" className="text-blue-700 hover:underline">
          Manage Projects
        </Link>
        <Link href="/dashboard/projects/new" className="text-blue-700 hover:underline">
          Add Project
        </Link>
        <span className="ml-auto text-gray-700">Signed in as {session.user.name}</span>
        <SignOutButton />
      </nav>
      {children}
    </>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <Suspense fallback={<p role="status">Loading dashboard...</p>}>
        <OwnerOnly>{children}</OwnerOnly>
      </Suspense>
    </main>
  );
}
