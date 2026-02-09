import '../globals.css';
import ClientShell from './client-shell';

export const metadata = {
  title: 'Easy Ride',
  description: '0% commission VTC platform'
};

export default function RootLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  return (
    <html lang={params.locale}>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
