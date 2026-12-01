import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Behaviors } from "@/components/layout/Behaviors";
import { ThemeScript } from "@/components/layout/ThemeScript";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  keywords: ["Product Designer", "UI/UX Designer", "UX strategy", "SaaS design", "Mobile app design", "Lahore", site.name],
  openGraph: {
    type: "website",
    title: `${site.name} | ${site.role}`,
    description: site.description,
    siteName: site.name,
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.role}`, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="grain" suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <div className="name-cursor" data-name-cursor aria-hidden="true">
          <span>{site.shortName.split(" ")[0]}</span>
        </div>
        <Behaviors />
      </body>
    </html>
  );
}
