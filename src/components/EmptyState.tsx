import { Inbox } from "lucide-react";

interface EmptyStateProps {
    onReportIssue: () => void;
}

export default function EmptyState({ onReportIssue }: EmptyStateProps) {
    return (
        <div className="text-center py-12 px-4 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-sm mb-6">
                <Inbox className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">No tickets found</h3>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                You haven&apos;t reported any issues yet. Everything seems to be running smoothly!
            </p>
            <button
                onClick={onReportIssue}
                className="btn-primary"
            >
                Report an Issue
            </button>
        </div>
    );
}
