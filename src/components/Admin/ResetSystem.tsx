import { Trash2, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ResetSystemProps {
    onReset: () => Promise<void>;
}

export default function ResetSystem({ onReset }: ResetSystemProps) {
    const [confirming, setConfirming] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleClick = async () => {
        if (!confirming) {
            setConfirming(true);
            return;
        }

        setLoading(true);
        await onReset();
        setLoading(false);
        setConfirming(false);
        toast.success("System Reset Complete");
    };

    return (
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-between shadow-soft transition-colors duration-300">
            <div>
                <div className="flex items-center gap-2 mb-2 text-[var(--status-error-text)]">
                    <AlertTriangle className="w-5 h-5" />
                    <h3 className="font-semibold">Danger Zone</h3>
                </div>
                <p className="text-sm text-text-muted mb-4">
                    Reset traffic simulation and clear all generated tickets.
                </p>
            </div>

            <button
                onClick={handleClick}
                disabled={loading}
                className={`
          w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all
          ${confirming
                        ? "bg-[var(--status-error-icon)] hover:opacity-90 text-white animate-pulse"
                        : "bg-[var(--status-error-bg)] text-[var(--status-error-text)] hover:bg-[var(--status-error-border)] border border-[var(--status-error-border)]"}
        `}
            >
                <Trash2 className="w-4 h-4" />
                {confirming ? "Confirm Reset?" : "Reset Demo System"}
            </button>
        </div>
    );
}
