import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Easy Ride',
  description: '0% commission VTC platform'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="border-b border-slate-800">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold text-white">
              Easy Ride
            </Link>
            <nav className="flex gap-4 text-sm text-slate-300">
              <Link href="/login">Login</Link>
              <Link href="/customer">Customer</Link>
              <Link href="/driver">Driver</Link>
              <Link href="/admin">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
