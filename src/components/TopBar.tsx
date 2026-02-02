"use client";

import { Zap } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { TOP_BAR_HEIGHT } from "@/app/theme-script";

export default function TopBar() {
    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 bg-background/80 backdrop-blur-md border-b border-border transition-colors duration-300"
            style={{ height: TOP_BAR_HEIGHT }}
        >
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-soft">
                    <Zap className="w-5 h-5" />
                </div>
                <span className="font-heading font-bold text-lg text-text tracking-tight">
                    AI Network Support
                </span>
            </div>

            <ThemeToggle />
        </header>
    );
}
