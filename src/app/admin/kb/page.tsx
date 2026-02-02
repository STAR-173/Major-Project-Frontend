
import SOPUpload from "@/components/Admin/SOPUpload";

export default function KnowledgeBasePage() {
    return (
        <div className="max-w-[1600px] mx-auto">
            <SOPUpload />

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Placeholder for future list */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 opacity-50">
                    <h3 className="text-white font-semibold mb-2">Recent Ingestions</h3>
                    <p className="text-gray-500 text-sm">No recent documents found.</p>
                </div>
            </div>
        </div>
    );
}
