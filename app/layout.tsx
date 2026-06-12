import type { Metadata } from "next";
import { helveticaExt } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coach PDP Prototype",
  description: "Foundation shell for the Coach mobile PDP prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${helveticaExt.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page-surface font-sans text-text-primary">
        {children}
      </body>
    </html>
  );
}
