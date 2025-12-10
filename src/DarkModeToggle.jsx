
import { useTheme } from "./theme";

export default function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      className="px-4 py-2 mb-5 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-white shadow"
      onClick={toggleTheme}
    >
      {theme === "dark" ? "☀️Light Mode" : "🌙 Dark Mode "}
    </button>
  );
}
