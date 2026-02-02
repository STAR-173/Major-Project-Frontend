import { ThumbsUp, ThumbsDown, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FeedbackActionsProps {
    onResolve: () => Promise<void>;
    onReopen: () => Promise<void>;
}

export default function FeedbackActions({ onResolve, onReopen }: FeedbackActionsProps) {
    const [loading, setLoading] = useState<"resolve" | "reopen" | null>(null);

    const handleResolve = async () => {
        setLoading("resolve");
        try {
            await onResolve();
            toast.success("Ticket closed", { description: "Glad we could help!" });
        } catch {
            toast.error("Failed to close ticket");
        } finally {
            setLoading(null);
        }
    };

    const handleReopen = async () => {
        setLoading("reopen");
        try {
            await onReopen();
            toast.success("Ticket escalated", { description: "Support team notified." });
        } catch {
            toast.error("Failed to escalate ticket");
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
            <span className="text-sm text-text-muted font-medium mr-auto">Is this issue resolved?</span>

            <button
                onClick={handleReopen}
                disabled={!!loading}
                className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 dark:text-red-400 rounded-lg transition-colors disabled:opacity-50"
            >
                {loading === "reopen" ? <Loader2 className="w-4 h-4 animate-spin" /> : <ThumbsDown className="w-4 h-4 mr-2" />}
                Still broken
            </button>

            <button
                onClick={handleResolve}
                disabled={!!loading}
                className="flex items-center px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 dark:text-green-400 rounded-lg transition-colors disabled:opacity-50"
            >
                {loading === "resolve" ? <Loader2 className="w-4 h-4 animate-spin" /> : <ThumbsUp className="w-4 h-4 mr-2" />}
                It works now
            </button>
        </div>
    );
}
