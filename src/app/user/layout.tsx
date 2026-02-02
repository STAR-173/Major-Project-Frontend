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
    title: "User Portal",
    description: "Manage your support tickets",
};

export default function UserLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className={`${firaCode.variable} ${firaSans.variable} min-h-screen bg-background text-text font-body selection:bg-cta selection:text-white`}>
            {/* 
        User Portal Scoped Design Tokens 
        Overriding global variables with user-portal/MASTER.md values
        Strategy: CSS Variables scope to this layout subtree
      */}
            <style>{`
        :root {
          /* Palette: Minimal Black + Accent Gold */
          --color-primary: #171717;
          --color-secondary: #404040;
          --color-cta: #D4AF37;
          --color-background: #FFFFFF;
          --color-text: #171717;
          
          /* Typography: Fira Code + Fira Sans */
          --font-heading: var(--font-heading);
          --font-body: var(--font-body);
        }
        
        /* Apply fonts */
        h1, h2, h3, h4, h5, h6 {
          font-family: var(--font-heading);
        }
        body {
          font-family: var(--font-body);
        }
      `}</style>

            <div className="max-w-[1200px] mx-auto p-4 md:p-8">
                {children}
            </div>
        </div>
    );
}
