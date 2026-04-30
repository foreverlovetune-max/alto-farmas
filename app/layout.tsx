import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { CartProvider } from '@/context/CartContext';
import MobileLayout from '@/components/MobileLayout';

export const metadata: Metadata = {
  title: 'Alto Farma - App',
  description: 'App de farmácia',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <CartProvider>
          <MobileLayout>
            {children}
          </MobileLayout>
        </CartProvider>
      </body>
    </html>
  );
}
