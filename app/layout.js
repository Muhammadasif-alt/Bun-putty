import { Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });
const display = Barlow_Condensed({ subsets: ['latin'], weight: ['800', '900'], style: ['italic'], variable: '--font-display', display: 'swap' });

export const metadata = {
  title: 'Bun&Patty | Freshly Made Burgers in Byward Market, Ottawa',
  description: 'Fresh, tasty, local burgers at 293 Dalhousie Street, Ottawa. Order online or through UberEats.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
