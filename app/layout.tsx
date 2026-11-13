import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://arazshams.vercel.app",
  ),
  title: {
    default: "Araz Shamsaddinlouy — Senior Software Engineer | Frontend-Focused",
    template: "%s — Araz Shamsaddinlouy",
  },
  description:
    "Senior Software Engineer with 11+ years of experience building scalable, accessible and high-performance products with React, Next.js, Angular and Vue.",
  keywords: [
    "Araz Shamsaddinlouy",
    "Senior Software Engineer | Frontend-Focused",
    "React Developer",
    "Next.js Developer",
    "Angular Developer",
    "Vue Developer",
    "TypeScript",
    "Frontend Architecture",
    "Türkiye",
  ],
  authors: [
    {
      name: "Araz Shamsaddinlouy",
      url: "https://arazshams.vercel.app",
    },
  ],
  creator: "Araz Shamsaddinlouy",
  publisher: "Araz Shamsaddinlouy",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: "Araz Shamsaddinlouy — Portfolio",
    title: "Araz Shamsaddinlouy — Senior Software Engineer | Frontend-Focused",
    description:
      "I build scalable, accessible and high-performance digital products with modern frontend technologies.",
    images: [
      {
        url: "/images/profile.png",
        width: 1106,
        height: 1422,
        alt: "Stylized professional portrait of Araz Shamsaddinlouy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Araz Shamsaddinlouy — Senior Software Engineer | Frontend-Focused",
    description:
      "11+ years building thoughtful, scalable and high-performance frontend products.",
    images: ["/images/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
  manifest: "/manifest.webmanifest",
  other: { "codex-preview": "development" },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f5f4f0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
