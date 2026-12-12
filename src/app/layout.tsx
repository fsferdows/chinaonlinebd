import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'China Online BD - Wholesale buy from China and Alibaba',
  description: 'China Online BD- Buy directly from China, Alibaba, and AliExpress at lowest wholesale price in BDT. Best for f-commerce, e-commerce, and local company owner.',
  keywords: 'China online bd, 1688 wholesale bangladesh, taobao bangladesh, alibaba in bdt, china cargo dhaka',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'China Online BD - Wholesale buy from China and Alibaba',
    description: 'Buy directly from China, Alibaba, and AliExpress at lowest wholesale price in BDT.',
    url: 'https://chinaonlinebd.com',
    siteName: 'China Online BD',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Jost:ital,wght@0,300..900;1,300..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f9fafb] text-[#101828] font-sans antialiased selection:bg-[#de1849] selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
