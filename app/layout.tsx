import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Domo Geodésico - La Vieja Adventures',
  description: 'Glamping Premium en La Vieja Adventures',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
