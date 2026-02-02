"use client";

import { Monitor, Book } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav() {
    const pathname = usePathname();

    const tabs = [
        { name: "Dashboard", href: "/admin", icon: Monitor },
        { name: "Knowledge Base", href: "/admin/kb", icon: Book },
    ];

    return (
        <nav className="shrink-0 mb-6">
            {/* Tabs */}
            <div className="border-b border-border flex gap-6">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            className={`
                                flex items-center gap-2 pb-3 text-sm font-medium transition-colors border-b-2 -mb-px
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
        </nav>
    );
}
