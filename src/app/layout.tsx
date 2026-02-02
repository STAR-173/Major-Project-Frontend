import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Network Support",
  description: "AI-Powered Network Support System for Employees and NetOps",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-background text-text">
        {children}
      </body>
    </html>
  );
}
