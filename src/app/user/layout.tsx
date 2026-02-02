import type { Metadata } from "next";
import { Fira_Code, Fira_Sans } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";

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
        <div className={`${firaCode.variable} ${firaSans.variable} user-portal-theme min-h-screen bg-background text-text font-body selection:bg-cta selection:text-white relative`}>
            {/*
                User Portal Scoped Design Tokens
                Managed via .user-portal-theme class in globals.css
            */}
            {/* Theme Toggle - Fixed position in top right corner */}
            <ThemeToggle className="fixed top-4 right-4 md:top-6 md:right-6 z-50" />
            <div className="max-w-[1200px] mx-auto p-4 md:p-8">
                {children}
            </div>
        </div>
    );
}
