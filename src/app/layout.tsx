import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "sonner";
import { ThemeScript } from "./theme-script";
import "./globals.css";

export const metadata = {
  title: "AI-Powered Network Support",
  description: "Enterprise Automated Support System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-background text-text transition-colors duration-300">
        <ThemeScript />
        <ThemeProvider>
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
