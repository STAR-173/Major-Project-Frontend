import type { Metadata } from "next";
import { Fira_Code, Fira_Sans } from "next/font/google";
import TopBar from "@/components/TopBar";
import { TOP_BAR_HEIGHT } from "@/app/theme-script";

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
        <div className={`${firaCode.variable} ${firaSans.variable} user-portal-theme min-h-screen bg-background text-text font-body selection:bg-cta selection:text-white`}>
            <TopBar variant="user" showBackLink />
            <div
                className="max-w-[1200px] mx-auto p-4 md:p-8"
                style={{ paddingTop: TOP_BAR_HEIGHT + 16 }}
            >
                {children}
            </div>
        </div>
    );
}
