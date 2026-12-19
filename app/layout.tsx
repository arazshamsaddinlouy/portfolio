import type { Metadata, Viewport } from "next";
import "./globals.css";

const base = "https://arazshams.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "Araz Shamsaddinlouy | Senior Frontend Engineer", template: "%s · Araz Shamsaddinlouy" },
  description: "Senior Frontend Engineer with 11+ years of experience in React, Next.js, TypeScript, Angular, Vue/Nuxt, frontend architecture and technical leadership.",
  keywords: ["Araz Shamsaddinlouy", "Senior Frontend Engineer", "Frontend Lead", "React", "Next.js", "Angular", "Vue", "Nuxt", "TypeScript", "Frontend Architecture", "Antalya", "Remote"],
  authors: [{ name: "Araz Shamsaddinlouy", url: base }],
  creator: "Araz Shamsaddinlouy",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile", locale: "en_US", url: base, siteName: "Araz Shamsaddinlouy · Portfolio",
    title: "Araz Shamsaddinlouy | Senior Frontend Engineer",
    description: "11+ years of frontend architecture, product engineering and technical leadership. Selected work, experience and contact.",
    images: [{ url: "/og-cover.png", width: 1200, height: 630, alt: "Araz Shamsaddinlouy – Senior Frontend Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Araz Shamsaddinlouy | Senior Frontend Engineer", images: ["/og-cover.png"] },
  robots: { index: true, follow: true }, category: "technology", manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};
export const viewport: Viewport = { themeColor: "#f7f8f6", colorScheme: "light" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
