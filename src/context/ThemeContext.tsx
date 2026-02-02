"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("light");
    const [mounted, setMounted] = useState(false);

    // Apply theme to document
    const applyTheme = (newTheme: Theme) => {
        const root = document.documentElement;
        root.setAttribute("data-theme", newTheme);
        if (newTheme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
    };

    useEffect(() => {
        setMounted(true);

        // Check localStorage or system preference
        const savedTheme = localStorage.getItem("app-theme") as Theme | null;
        if (savedTheme) {
            setThemeState(savedTheme);
            applyTheme(savedTheme);
        } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            setThemeState("dark");
            applyTheme("dark");
        } else {
            setThemeState("light");
            applyTheme("light");
        }

        // Listener for system preference changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = (e: MediaQueryListEvent) => {
            if (!localStorage.getItem("app-theme")) {
                const newTheme = e.matches ? "dark" : "light";
                setThemeState(newTheme);
                applyTheme(newTheme);
            }
        };
        mediaQuery.addEventListener("change", handleChange);

        // Listener for cross-tab sync
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "app-theme" && e.newValue) {
                const newTheme = e.newValue as Theme;
                setThemeState(newTheme);
                applyTheme(newTheme);
            }
        };
        window.addEventListener("storage", handleStorageChange);

        return () => {
            mediaQuery.removeEventListener("change", handleChange);
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        localStorage.setItem("app-theme", newTheme);
        applyTheme(newTheme);

        // Dispatch event for same-tab sync if needed elsewhere
        window.dispatchEvent(new Event("themechange"));
    };

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    // Avoid hydration mismatch by rendering nothing until mounted
    if (!mounted) {
        return <>{children}</>;
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
