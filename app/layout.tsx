import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achmad Fauzal | Portfolio",
  description: "Software Engineer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}