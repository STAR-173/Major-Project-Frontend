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
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-2 mb-2 text-red-500">
                    <AlertTriangle className="w-5 h-5" />
                    <h3 className="font-semibold">Danger Zone</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">
                    Reset traffic simulation and clear all generated tickets.
                </p>
            </div>

            <button
                onClick={handleClick}
                disabled={loading}
                className={`
          w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all
          ${confirming
                        ? "bg-red-600 hover:bg-red-700 text-white animate-pulse"
                        : "bg-red-950 text-red-500 hover:bg-red-900 border border-red-900"}
        `}
            >
                <Trash2 className="w-4 h-4" />
                {confirming ? "Confirm Reset?" : "Reset Demo System"}
            </button>
        </div>
    );
}
