import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEDIVANTA CARE | International medical travel coordination",
  description: "Administrative coordination for patients travelling abroad for treatment.",
  icons: { icon: "/m-draft.svg" },
  robots: { index: false, follow: false }, // remove at approved launch
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white font-sans text-navy antialiased">{children}</body>
    </html>
  );
}
