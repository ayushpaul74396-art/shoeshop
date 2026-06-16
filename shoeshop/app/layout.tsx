/**
 * app/layout.tsx — The Root Layout
 *
 * Every single page in the app is wrapped by this layout.
 * Think of it like the outer shell of your app — it contains
 * things that should appear on EVERY page:
 *   - The HTML <head> with fonts and metadata
 *   - Any global providers (session, cart state, etc.)
 *
 * `{children}` is where the actual page content goes.
 * Next.js automatically swaps out `children` as you navigate.
 */

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: {
    default: "SoleStore — Premium Footwear",
    template: "%s | SoleStore",
  },
  description:
    "Shop the latest shoes from Nike, Adidas, Puma, and more. Free delivery on orders above ₹499.",
  keywords: ["shoes", "footwear", "nike", "adidas", "puma", "sneakers"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
