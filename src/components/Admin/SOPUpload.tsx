"use client";

import { useState, useRef } from "react";
import { UploadCloud, FileText, X } from "lucide-react";
import { MockService } from "@/lib/api";
import { notify } from "@/lib/toast";
import AdminLoadingOverlay from "@/components/Admin/AdminLoadingOverlay";

export default function SOPUpload() {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const droppedFile = e.dataTransfer.files[0];
        validateAndSetFile(droppedFile);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (f: File) => {
        if (f.type !== "application/pdf") {
            notify.validation("Error: Invalid Input", "Only PDF files are allowed");
            return;
        }
        if (f.size > 10 * 1024 * 1024) { // 10MB
            notify.validation("Error: Invalid Input", "File size exceeds 10MB limit");
            return;
        }
        setFile(f);
    };

    const handleUpload = async () => {
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            await MockService.uploadSOP(formData);
            notify.success("Ingested", `${file.name} successfully analyzed.`);
            setFile(null); // Reset
        } catch {
            notify.networkError(() => handleUpload());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 max-w-2xl mx-auto mt-8">
            {loading && <AdminLoadingOverlay />}

            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Knowledge Base Injection</h2>
                <p className="text-gray-400">Upload Standard Operating Procedures (SOPs) for the AI.</p>
            </div>

            {!file ? (
                <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-700 hover:border-blue-500 hover:bg-gray-800/30 rounded-xl p-12 flex flex-col items-center cursor-pointer transition-all group"
                >
                    <UploadCloud className="w-16 h-16 text-gray-600 group-hover:text-blue-400 mb-4 transition-colors" />
                    <p className="text-lg text-gray-300 font-medium">Click or drag PDF here</p>
                    <p className="text-sm text-gray-500 mt-2">Max 10MB • .pdf only</p>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="application/pdf"
                        onChange={handleChange}
                    />
                </div>
            ) : (
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-red-500/10 rounded-lg">
                                <FileText className="w-8 h-8 text-red-400" />
                            </div>
                            <div>
                                <p className="text-white font-medium">{file.name}</p>
                                <p className="text-sm text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setFile(null)}
                            className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-red-400 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleUpload}
                            className="btn-primary bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
                        >
                            <UploadCloud className="w-4 h-4" />
                            Ingest Document
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
