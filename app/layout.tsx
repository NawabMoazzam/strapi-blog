import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/client-providers";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true, // Add this
  fallback: ['system-ui', 'arial'], // Add thi
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  adjustFontFallback: true, // Add this
  fallback: ['system-ui', 'arial'], // Add thi
});

export const revalidate = 3600; // revalidate new data after every 1 hour

export const metadata: Metadata = {
  title: {
    default: "Strapi Blog",
    template: "%s - Strapi Blog",
  },
  description:
    "A fully responsive, feature-rich blog platform built with Next.js 15, TypeScript, Tailwind CSS, and powered by Strapi CMS for content management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_STRAPI_URL} />
        <link rel="preconnect" href={process.env.NEXT_PUBLIC_STRAPI_URL} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientProviders header={<Header />}>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
