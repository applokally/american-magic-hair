import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "American Magic Hair",
  description: "Site institucional da American Magic Hair.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}