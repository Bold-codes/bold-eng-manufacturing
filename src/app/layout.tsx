import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteContent } from "@/lib/content";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const site = getSiteContent();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://boldengineering.example";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: site.seo.defaultTitle,
      template: site.seo.titleTemplate,
    },
    description: site.seo.defaultDescription,
    icons: {
      icon: site.faviconPath,
    },
    openGraph: {
      title: site.seo.defaultTitle,
      description: site.seo.defaultDescription,
      images: [{ url: site.ogImagePath }],
      type: "website",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSiteContent();

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#0a0d12] text-[#f1f5f9]">
        <SiteHeader site={site} />
        <main className="flex-1">{children}</main>
        <SiteFooter site={site} />
      </body>
    </html>
  );
}
