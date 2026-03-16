import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delifery",
  description: "Community-based grocery and item delivery platform"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
