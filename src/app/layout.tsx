import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'DSAPrep - Master Data Structures & Algorithms',
  description:
    'Free, open-source platform to practice DSA through interactive problems with Java and Python solutions and test cases.',
  keywords: [
    'DSA',
    'Data Structures',
    'Algorithms',
    'LeetCode',
    'Java',
    'Python',
    'Coding Interview',
    'Open Source',
  ],
  authors: [{ name: 'ajitrloni27', url: 'https://github.com/ajitrloni27' }],
  openGraph: {
    title: 'DSAPrep - Master Data Structures & Algorithms',
    description:
      'Practice DSA problems from basics to advanced with Java and Python solutions and test cases. 100% Free & Open Source.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-[#F8F9FB] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 transition-colors">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
