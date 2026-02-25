import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles
import { CartProvider } from '@/components/CartContext';
import CartModal from '@/components/CartModal';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Book Publishing',
  description: 'A book can change your life.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased text-[#1E1E1E] bg-[#FDFBF5] min-h-screen flex flex-col" suppressHydrationWarning>
        <CartProvider>
          {children}
          <Footer />
          <CartModal />
        </CartProvider>
      </body>
    </html>
  );
}
