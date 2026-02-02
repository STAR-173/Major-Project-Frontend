"use client";

import { Zap, Monitor, Users, ArrowLeft, LucideIcon } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { TOP_BAR_HEIGHT } from "@/app/theme-script";

interface TopBarProps {
    variant?: "home" | "user" | "admin";
    showBackLink?: boolean;
    statusIndicator?: React.ReactNode;
}

const variants: Record<string, { title: string; icon: LucideIcon; iconBg: string }> = {
    home: {
        title: "AI Network Support",
        icon: Zap,
        iconBg: "bg-primary",
    },
    user: {
        title: "User Portal",
        icon: Users,
        iconBg: "bg-primary",
    },
    admin: {
        title: "NetOps Console",
        icon: Monitor,
        iconBg: "bg-cta",
    },
};

export default function TopBar({
    variant = "home",
    showBackLink = false,
    statusIndicator
}: TopBarProps) {
    const { title, icon: Icon, iconBg } = variants[variant] || variants.home;

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 bg-background/80 backdrop-blur-md border-b border-border transition-colors duration-300"
            style={{ height: TOP_BAR_HEIGHT }}
        >
            <div className="flex items-center gap-4">
                {showBackLink && (
                    <Link
                        href="/"
                        className="flex items-center gap-1 text-text-muted hover:text-text transition-colors text-sm mr-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="hidden sm:inline">Back</span>
                    </Link>
                )}
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full ${iconBg} flex items-center justify-center text-white shadow-soft`}>
                        <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-heading font-bold text-lg text-text tracking-tight">
                        {title}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {statusIndicator}
                <ThemeToggle />
            </div>
        </header>
    );
}
