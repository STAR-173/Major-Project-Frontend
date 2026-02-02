import { CheckSquare, X } from "lucide-react";

interface TicketSuccessModalProps {
    onClose: () => void;
}

export default function TicketSuccessModal({ onClose }: TicketSuccessModalProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-surface rounded-2xl shadow-xl w-full max-w-sm p-6 relative animate-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-text-muted hover:text-text transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                        <CheckSquare className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>

                    <h2 className="text-2xl font-bold text-text mb-2">Ticket Created</h2>
                    <p className="text-text-muted mb-6">
                        Your ticket has been successfully submitted. Our AI agent is now analyzing your issue.
                    </p>

                    <button
                        onClick={onClose}
                        className="w-full btn-primary bg-green-600 hover:bg-green-700 text-white"
                    >
                        Return to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
}
