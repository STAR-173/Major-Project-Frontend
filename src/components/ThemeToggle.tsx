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
            className={`relative w-10 h-10 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${className}`}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title="Toggle theme"
        >
            <div className="relative w-full h-full">
                <Sun
                    className={`absolute inset-0 w-full h-full text-orange-500 transition-all duration-300 transform ${theme === "light" ? "rotate-0 opacity-100 scale-100" : "-rotate-90 opacity-0 scale-50"
                        }`}
                />
                <Moon
                    className={`absolute inset-0 w-full h-full text-primary transition-all duration-300 transform ${theme === "dark" ? "rotate-0 opacity-100 scale-100" : "rotate-90 opacity-0 scale-50"
                        }`}
                />
            </div>
        </button>
    );
}
