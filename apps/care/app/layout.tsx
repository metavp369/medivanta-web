import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "./header";
import { Footer } from "./ui";

export const metadata: Metadata = {
  title: { default: "MEDIVANTA CARE | International medical travel coordination", template: "%s | MEDIVANTA CARE" },
  description: "Administrative coordination for patients travelling to India for treatment.",
  icons: { icon: "/m-draft.svg" },
  robots: { index: false, follow: false }, // remove at approved launch
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white font-sans text-navy antialiased">
        <aside aria-label="Draft notice" className="bg-mist px-4 py-2 text-center text-sm">Draft website. Content and logo are awaiting approval.</aside>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
