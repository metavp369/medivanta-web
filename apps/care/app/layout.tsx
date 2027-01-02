import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "./header";
import { live, origin } from "./site";
import { Footer } from "./ui";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "MEDIVANTA CARE | International medical travel coordination", template: "%s | MEDIVANTA CARE" },
  description: "Administrative coordination for patients travelling to India for treatment.",
  alternates: { canonical: "./" },
  openGraph: { siteName: "MEDIVANTA CARE", type: "website", locale: "en_GB", url: "./" },
  twitter: { card: "summary_large_image" },
  robots: live ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white font-sans text-navy antialiased">
        <a href="#content" className="sr-only z-50 rounded-field bg-navy font-bold text-white focus:not-sr-only focus:px-4 focus:py-3 focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
        {!live && <aside aria-label="Draft notice" className="bg-mist px-4 py-2 text-center text-sm">Draft website. Content is awaiting approval.</aside>}
        <Header />
        <div id="content" tabIndex={-1} className="outline-none">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
