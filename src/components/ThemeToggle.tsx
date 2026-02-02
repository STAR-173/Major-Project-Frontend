"use client";

import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

interface ThemeToggleProps {
    className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
    const { theme, toggleTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className={`w-10 h-10 ${className}`} aria-hidden="true" />
        );
    }

    return (
        <button
            onClick={toggleTheme}
            className={`relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${className}`}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
            <div className="relative w-6 h-6">
                <Sun
                    className={`absolute inset-0 w-6 h-6 text-orange-500 transition-all duration-500 transform ${theme === "light" ? "rotate-0 opacity-100 scale-100" : "-rotate-90 opacity-0 scale-50"
                        }`}
                />
                <Moon
                    className={`absolute inset-0 w-6 h-6 text-primary transition-all duration-500 transform ${theme === "dark" ? "rotate-0 opacity-100 scale-100" : "rotate-90 opacity-0 scale-50"
                        }`}
                />
            </div>
        </button>
    );
}
