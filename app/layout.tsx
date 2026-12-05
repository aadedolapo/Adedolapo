import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, JetBrains_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });

const description =
  "Dolapo Adebo is a data scientist and ML engineer at the Rosalind Franklin Institute, building intelligent systems across scientific research, machine learning and software engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: `${profile.name} — ${profile.title}`, template: `%s — ${profile.name}` },
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    title: `${profile.name} — ${profile.title}`,
    description,
    url: "./",
    siteName: profile.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#edefea",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${geist.variable} ${mono.variable} ${display.variable} antialiased`}>
      <body className="min-h-svh">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="pt-(--nav-h) outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
