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
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-full mb-6">
                    <AlertCircle className="w-10 h-10 text-red-600 dark:text-red-500" />
                </div>

                <h3 className="text-xl font-bold text-text mb-2">{title}</h3>
                <p className="text-text-muted mb-8 leading-relaxed">
                    {description}
                </p>

                <div className="flex w-full gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-3 px-4 rounded-xl border border-border text-text-muted font-medium hover:bg-background hover:text-text transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 px-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 dark:hover:bg-red-500 transition-all shadow-lg shadow-red-500/20"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
