"use client";

import { Monitor, Book, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav() {
    const pathname = usePathname();

    const tabs = [
        { name: "Dashboard", href: "/admin", icon: Monitor },
        { name: "Knowledge Base", href: "/admin/kb", icon: Book },
    ];

    return (
        <div className="mb-8">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <Link
                        href="/"
                        className="inline-flex items-center text-text-muted hover:text-text transition-colors mb-2 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Role Selection
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-cta/10 rounded-lg">
                            <Monitor className="w-8 h-8 text-cta" />
                        </div>
                        <h1 className="text-3xl font-bold text-text">
                            NetOps Console
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 mr-14">
                    <span className="w-2 h-2 bg-[var(--status-success-icon)] rounded-full animate-pulse" />
                    <span className="text-sm text-[var(--status-success-text)] font-mono">System Online</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-border flex space-x-6">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            className={`
                flex items-center gap-2 pb-3 text-sm font-medium transition-colors border-b-2
                ${isActive
                                    ? "text-primary border-primary"
                                    : "text-text-muted border-transparent hover:text-text hover:border-border"}
              `}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.name}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
