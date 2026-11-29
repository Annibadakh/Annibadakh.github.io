import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

// Both icons are rendered and CSS picks one, so the prerendered HTML matches every visitor's theme.
export default function ThemeToggle({ className = "" }) {
  const { toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className={`grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:border-accent hover:text-accent-ink ${className}`}
    >
      <Moon size={17} className="dark:hidden" />
      <Sun size={17} className="hidden dark:block" />
    </button>
  );
}
