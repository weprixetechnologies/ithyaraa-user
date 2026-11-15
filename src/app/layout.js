import Header from "@/components/header/header";
import Footer from "@/components/footer/Footer";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import StoreProvider from "@/redux/provider";
import { WishlistProvider } from "@/contexts/WishlistContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProductBadgesProvider } from "@/contexts/ProductBadgesContext";
import { Montserrat, Poppins, Roboto, Playfair_Display, Inter, Parisienne } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const parisienne = Parisienne({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-parisienne',
  display: 'swap',
});

import ReferralTracker from "@/components/ReferralTracker";
import { Suspense } from "react";
import NavigationProgress from "@/components/ui/NavigationProgress";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ithyaraa.com'),
  title: {
    default: 'ITHYARAA – Fashion for GenZ & Millennials',
    template: '%s | ITHYARAA',
  },
  description: 'Discover the latest trends in fashion at ITHYARAA.',
  openGraph: {
    title: 'ITHYARAA – Fashion for GenZ & Millennials',
    description: 'Discover the latest trends in fashion at ITHYARAA.',
    url: '/',
    siteName: 'ITHYARAA',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ITHYARAA',
    description: 'Discover the latest trends in fashion at ITHYARAA.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${poppins.variable} ${roboto.variable} ${playfair.variable} ${inter.variable} ${parisienne.variable}`}>
      <head>
        <link rel="preconnect" href="https://ithyaraa.b-cdn.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://ithyaraa.b-cdn.net" />
        <link rel="preconnect" href="https://backend.ithyaraa.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://backend.ithyaraa.com" />
      </head>
      <body>
        <StoreProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <AuthProvider>
            <WishlistProvider>
              <ProductBadgesProvider>
                <ReferralTracker />
                <ToastContainer />
                <Header />
                <main className="min-h-screen">
                  {children}
                </main>
                <Footer />
              </ProductBadgesProvider>
            </WishlistProvider>
          </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
