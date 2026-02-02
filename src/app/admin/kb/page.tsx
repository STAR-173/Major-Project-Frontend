
import SOPUpload from "@/components/Admin/SOPUpload";

export default function KnowledgeBasePage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <SOPUpload />

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Placeholder for future list */}
                <div className="bg-surface border border-border rounded-xl p-6 opacity-50 shadow-soft transition-colors duration-300">
                    <h3 className="text-text font-semibold mb-2">Recent Ingestions</h3>
                    <p className="text-text-muted text-sm">No recent documents found.</p>
                </div>
            </div>
        </div>
    );
}
