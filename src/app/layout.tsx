'use client';

import { Suspense } from 'react';
import Header from "@/components/navigation/Header";
import HeaderInternal from "@/components/navigation/HeaderInternal";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { WishlistProvider } from "@/components/wishlist/WishlistProvider";
import { AccountProvider } from "@/components/account/AccountProvider";
import CartDrawer from "@/components/cart/CartDrawer";
import WishlistDrawer from "@/components/wishlist/WishlistDrawer";
import { Geist, Geist_Mono } from "next/font/google";
import { usePathname } from "next/navigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#F9F8F6] text-stone-900 antialiased">
        <CartProvider>
          <WishlistProvider>
            <AccountProvider>
              {isHome ? (
                <Header />
              ) : (
                <>
                  <HeaderInternal />
                  <div className="pt-8 md:pt-10 lg:pt-12 bg-[#F9F8F6]" />
                </>
              )}

              {/* Contenu de la page */}
              <div className="flex-1">{children}</div>

              {/* Pied de page global */}
              <Suspense fallback={<div className="h-24 animate-pulse rounded-2xl bg-[#F2ECE4] w-3/4" />}>
                <Footer />
              </Suspense>

              {/* Tiroirs panier & liste de souhaits */}
              <CartDrawer />
              <WishlistDrawer />
            </AccountProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}