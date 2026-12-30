import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GearShare",
  description: "Rent and lend creator gear.",
};

// Root layout: wraps every page
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}