import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { SmoothScrollProvider } from "@/components/SmoothScroll";
import { FloatingActions } from "@/components/FloatingActions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "تكتكنو - متجر الإلكترونيات",
  description: "متجرك الموثوق للإلكترونيات - هواتف، لابتوبات، سماعات وأحدث التقنيات بأفضل الأسعار",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <SmoothScrollProvider>
            {children}
            <FloatingActions />
          </SmoothScrollProvider>
        </Providers>
      </body>
    </html>
  );
}
