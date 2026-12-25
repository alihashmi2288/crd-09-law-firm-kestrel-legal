import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import '@/styles/global.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kestrel Legal — Corporate, M&A & Commercial Litigation Partners',
  description:
    'Chicago corporate, M&A, and commercial litigation law firm advising private equity sponsors, industrial boards, and general counsel from 190 S LaSalle St, Suite 2400.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#F9F8F5] font-sans text-[#111820] antialiased">
        {children}
      </body>
    </html>
  );
}
