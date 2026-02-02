import type { Metadata } from "next";
import { Fira_Code, Fira_Sans } from "next/font/google";
import AdminNav from "@/components/Admin/AdminNav";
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
    title: "NetOps Admin Console",
    description: "Network Operations Center",
};

export default function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className={`${firaCode.variable} ${firaSans.variable} admin-console-theme min-h-screen bg-background text-text font-body selection:bg-cta selection:text-white relative`}>
            {/* 
                Admin Console Scoped Design Tokens 
                Managed via .admin-console-theme class in globals.css
            */}
            <div className="w-full h-full p-6 md:p-8">
                <AdminNav />
                {/* Position ThemeToggle absolute to the container, aligning with padding */}
                <ThemeToggle className="absolute top-6 right-6" />
                {children}
            </div>
        </div>
    );
}
