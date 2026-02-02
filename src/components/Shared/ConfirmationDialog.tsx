"use client";

import { AlertCircle } from "lucide-react";
import Modal from "./Modal";

interface ConfirmationDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmLabel?: string;
}

export default function ConfirmationDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel = "Confirm Action"
}: ConfirmationDialogProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="p-8 flex flex-col items-center text-center max-w-md mx-auto">
                <div className="p-4 bg-red-500/10 rounded-full mb-6">
                    <AlertCircle className="w-10 h-10 text-red-500" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                    {description}
                </p>

                <div className="flex w-full gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 px-4 rounded-xl border border-gray-700 text-gray-300 font-medium hover:bg-gray-800 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 px-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500 transition-all shadow-lg shadow-red-900/20"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
