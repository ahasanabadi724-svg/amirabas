import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'بازارهاب | بازار عمده‌فروشی آنلاین',
  description: 'پلتفرم B2B برای خرید و فروش عمده محصولات کشاورزی، غذایی و صنعتی'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
