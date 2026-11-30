import Link from 'next/link';
import { cacheLife } from 'next/cache';

export default async function Footer() {
  'use cache';
  cacheLife('days'); // refreshes daily so the year stays current

  return (
    <footer className="bg-gray-800 text-white py-4 mt-12">
      <div className="container mx-auto text-center px-4">
        <p>Copyright &copy; {new Date().getFullYear()} | Pascal Okezie | All rights reserved</p>
        <p className="mt-2 text-sm">
          <Link href="/login" className="underline">
            Owner sign in
          </Link>
        </p>
      </div>
    </footer>
  );
}
