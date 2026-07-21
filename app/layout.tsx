// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import Cursor from "./components/ui/Cursor";

export const metadata: Metadata = {
  title: "Premium Architecture",
  description: "Modern Premium Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#0A0A0A] text-white antialiased overflow-x-hidden">
        <Cursor />
        {children}
      </body>
    </html>
  );
}