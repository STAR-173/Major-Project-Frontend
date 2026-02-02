import { toast } from "sonner";
import { AlertCircle, WifiOff, Check } from "lucide-react";
import React from "react";

export const notify = {
    // Action Success Toast
    success: (message: string, description?: string) => {
        toast.success(message, {
            description,
            icon: <Check className="w-5 h-5 text-toast-success-icon" />,
            className: "!bg-toast-success-bg !border-toast-success-border !text-toast-success-text",
        });
    },

    // Validation Error Toast (Client-side)
    validation: (message: string = "Error: Invalid Input", description?: string) => {
        toast.error(message, {
            description,
            icon: <AlertCircle className="w-5 h-5 text-toast-error-icon" />,
            className: "!bg-toast-error-bg !border-toast-error-border !text-toast-error-text",
        });
    },

    // Network Error Toast (Server-side/API)
    networkError: (retryFn?: () => void) => {
        toast.error("Error: 500/Timeout", {
            description: "Network failure or server error",
            icon: <WifiOff className="w-5 h-5 text-toast-error-icon" />,
            className: "!bg-toast-error-bg !border-toast-error-border !text-toast-error-text",
            action: retryFn ? {
                label: "Retry",
                onClick: retryFn,
            } : undefined,
            duration: 8000, // Longer duration for network errors
        });
    },
};
