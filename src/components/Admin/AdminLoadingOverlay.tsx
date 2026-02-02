import { Loader2 } from "lucide-react";

export default function AdminLoadingOverlay() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-yellow-950/20 backdrop-blur-sm border-t-4 border-yellow-500/50">
            <div className="flex flex-col items-center p-8 bg-gray-900 border border-yellow-500/30 rounded-2xl shadow-2xl shadow-yellow-900/20">
                <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mb-4" />
                <h3 className="text-lg font-semibold text-white">Processing</h3>
                <p className="text-yellow-500/80 text-sm mt-1 animate-pulse">
                    Administrative Action in Progress...
                </p>
            </div>
        </div>
    );
}
