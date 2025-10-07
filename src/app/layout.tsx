import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Banners from '@/components/pagecomponets/Banners'
import CursorDemo from '@/components/CursorEdit'
import NavigationMenuDemo from '@/components/Navigation-menu-bar'
import PageFooter from '@/components/Footer'



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BIpul Roy - Portfolio",
  description: "Full Stack Web Developer "
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
          <CursorDemo />
          <Banners />
          <NavigationMenuDemo />
          {children}
          <PageFooter />
      </body>
    </html>
  );
}
