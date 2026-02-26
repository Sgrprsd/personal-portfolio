import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        relative inline-flex h-8 w-14 items-center rounded-full
        border transition-all duration-300
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
        ${
          isDark
            ? "bg-surface-elevated border-surface-border ring-offset-surface"
            : "bg-slate-100 border-slate-200 ring-offset-white"
        }
      `}
    >
      {/* Track icons */}
      <span className="absolute left-1.5 flex h-5 w-5 items-center justify-center">
        <Moon
          size={11}
          className={`transition-all duration-300 ${
            isDark ? "opacity-60 text-white/60" : "opacity-0 text-slate-400"
          }`}
        />
      </span>
      <span className="absolute right-1.5 flex h-5 w-5 items-center justify-center">
        <Sun
          size={11}
          className={`transition-all duration-300 ${
            isDark ? "opacity-0 text-white/60" : "opacity-60 text-slate-500"
          }`}
        />
      </span>

      {/* Thumb */}
      <span
        className={`
          inline-flex h-5 w-5 items-center justify-center rounded-full shadow
          transition-all duration-300 ease-in-out
          ${
            isDark
              ? "translate-x-1 bg-white/10 border border-white/20"
              : "translate-x-[calc(3.5rem-1.75rem)] bg-white border border-slate-200 shadow-sm"
          }
        `}
      >
        {isDark ? (
          <Moon size={9} className="text-white/70" />
        ) : (
          <Sun size={9} className="text-accent" />
        )}
      </span>
    </button>
  );
}
