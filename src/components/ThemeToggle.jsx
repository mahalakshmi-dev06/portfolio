import { HiSun, HiMoon } from "react-icons/hi";

export default function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label="Toggle theme"
      className="h-9 w-9 flex items-center justify-center rounded-full border border-navy-700 text-amber-400 hover:border-teal-400 transition-colors"
    >
      {dark ? <HiSun /> : <HiMoon />}
    </button>
  );
}
