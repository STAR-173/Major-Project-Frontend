import { Loader2 } from "lucide-react";

export default function LoadingOverlay() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div className="flex flex-col items-center p-8 bg-surface border border-border rounded-2xl shadow-card">
                <Loader2 className="w-12 h-12 text-cta animate-spin mb-4" />
                <p className="text-cta font-medium animate-pulse">Processing Request...</p>
            </div>
        </div>
    );
}
