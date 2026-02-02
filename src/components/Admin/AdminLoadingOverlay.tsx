import { Loader2 } from "lucide-react";

export default function AdminLoadingOverlay() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--status-warning-bg)]/50 backdrop-blur-sm border-t-4 border-[var(--status-warning-border)]">
            <div className="flex flex-col items-center p-8 bg-surface border border-[var(--status-warning-border)] rounded-2xl shadow-2xl">
                <Loader2 className="w-12 h-12 text-[var(--status-warning-icon)] animate-spin mb-4" />
                <h3 className="text-lg font-semibold text-text">Processing</h3>
                <p className="text-[var(--status-warning-text)] text-sm mt-1 animate-pulse">
                    Administrative Action in Progress...
                </p>
            </div>
        </div>
    );
}
