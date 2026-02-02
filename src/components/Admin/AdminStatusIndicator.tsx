"use client";

export default function AdminStatusIndicator() {
    return (
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[var(--status-success-icon)] rounded-full animate-pulse" />
            <span className="text-sm text-[var(--status-success-text)] font-mono hidden sm:inline">
                System Online
            </span>
        </div>
    );
}
