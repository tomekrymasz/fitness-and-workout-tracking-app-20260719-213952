import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/sidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FitFlow | Unified Human Performance Optimization',
  description: 'Maximize human capability, streamline performance feedback loops, and foster aggregate biological metrics.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col md:flex-row bg-background text-foreground`}>
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          {children}
        </main>
      </body>
    </html>
  );
}
