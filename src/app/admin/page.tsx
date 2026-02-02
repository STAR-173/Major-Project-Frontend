import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminPlaceholder() {
    return (
        <div className="min-h-screen p-8 flex flex-col items-center justify-center bg-background text-text">
            <div className="w-full max-w-md">
                <Link
                    href="/"
                    className="inline-flex items-center text-muted mb-8 hover:text-primary transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Role Selection
                </Link>

                <div className="card text-center border-t-4 border-purple-500">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl">🛡️</span>
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Admin Console</h1>
                    <p className="text-muted mb-6">
                        Network operations and dashboard interface coming soon.
                    </p>
                    <div className="p-4 bg-yellow-50 text-yellow-800 rounded-soft text-sm">
                        🚧 Work in Progress
                    </div>
                </div>
            </div>
        </div>
    );
}
