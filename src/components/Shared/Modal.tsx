"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
                return;
            }

            if (e.key === "Tab") {
                // Focus Trap Logic
                const modalElement = document.getElementById("modal-content");
                if (!modalElement) return;

                const focusableElements = modalElement.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );

                if (focusableElements.length === 0) return;

                const firstElement = focusableElements[0] as HTMLElement;
                const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        };

        if (isOpen) {
            window.addEventListener("keydown", handleKeyDown);
            // Focus first element on open
            setTimeout(() => {
                const modalElement = document.getElementById("modal-content");
                const firstElement = modalElement?.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                )[0] as HTMLElement;
                firstElement?.focus();
            }, 50);
        }

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop Click */}
            <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

            {/* Content */}
            <div
                id="modal-content"
                className="relative z-10 w-full max-w-4xl bg-background border border-border rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 focus:outline-none"
                tabIndex={-1}
            >
                <div className="flex justify-end p-4 absolute top-0 right-0 z-20">
                    <button
                        onClick={onClose}
                        aria-label="Close modal"
                        className="p-2 text-text-muted hover:text-text rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-0">
                    {children}
                </div>
            </div>
        </div>
    );
}
