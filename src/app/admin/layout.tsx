import type { Metadata } from "next";
import { Fira_Code, Fira_Sans } from "next/font/google";
import AdminNav from "@/components/Admin/AdminNav";
import TopBar from "@/components/TopBar";
import { TOP_BAR_HEIGHT } from "@/app/theme-script";
import AdminStatusIndicator from "@/components/Admin/AdminStatusIndicator";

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
        <div className={`${firaCode.variable} ${firaSans.variable} admin-console-theme h-screen overflow-hidden bg-background text-text font-body selection:bg-cta selection:text-white`}>
            <TopBar
                variant="admin"
                showBackLink
                statusIndicator={<AdminStatusIndicator />}
            />
            <div
                className="w-full flex flex-col px-6 md:px-8 pb-6 md:pb-8 overflow-hidden"
                style={{ height: `calc(100vh - ${TOP_BAR_HEIGHT}px)`, paddingTop: 24 }}
            >
                <AdminNav />
                <div className="flex-1 overflow-hidden">
                    {children}
                </div>
            </div>
        </div>
    );
}
