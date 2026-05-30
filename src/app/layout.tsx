import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BSE Sector Dashboard | MiniBloomberg",
  description: "Real-time BSE sector heatmap and stock tracker — 134 sectors at a glance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="scanlines">{children}</body>
    </html>
  );
}
