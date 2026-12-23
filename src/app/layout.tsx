import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Save One: Nepali Music",
  description: "Save one Nepali song from each year, 1980–2025.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
