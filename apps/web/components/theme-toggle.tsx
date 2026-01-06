"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
    const { setTheme, theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button className="theme-toggle" aria-label="Toggle theme">
                <div style={{ width: 20, height: 20 }} />
            </button>
        );
    }

    return (
        <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
        >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            <style jsx>{`
        .theme-toggle {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--foreground);
          padding: var(--padding-sm);
          border-radius: var(--radius-md);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s;
        }
        .theme-toggle:hover {
          background-color: var(--surface-hover);
        }
      `}</style>
        </button>
    );
}
