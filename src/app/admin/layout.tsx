import type { Metadata } from "next";
import { Fira_Code, Fira_Sans } from "next/font/google";

const firaCode = Fira_Code({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-heading",
});

const firaSans = Fira_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-body",
});

export const metadata: Metadata = {
    title: "NetOps Admin Console",
    description: "Network Operations Center",
};

import AdminNav from "@/components/Admin/AdminNav";

export default function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className={`${firaCode.variable} ${firaSans.variable} min-h-screen bg-slate-950 text-slate-50 font-body selection:bg-blue-500 selection:text-white`}>
            {/* 
        Admin Console Scoped Design Tokens 
        Dark Mode (OLED) - Slate 950 Background
      */}
            <style>{`
        :root {
          /* Palette: Dark Mode */
          --color-background: #020617; /* Slate 950 */
          --color-surface: #0f172a; /* Slate 900 */
          --color-primary: #3b82f6; /* Blue 500 */
          --color-secondary: #64748b; /* Slate 500 */
          --color-cta: #f59e0b; /* Amber 500 */
          --color-text: #f8fafc; /* Slate 50 */
          
          /* Typography */
          --font-heading: var(--font-heading);
          --font-body: var(--font-body);
        }
        
        h1, h2, h3, h4, h5, h6 { font-family: var(--font-heading); }
        body { font-family: var(--font-body); }
      `}</style>

            <div className="w-full h-full p-6 md:p-8">
                <AdminNav />
                {children}
            </div>
        </div>
    );
}
