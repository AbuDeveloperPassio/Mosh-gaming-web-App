import { Search, Gamepad2, X } from "lucide-react";

export default function Navbar({ darkMode, setDarkMode, search, setSearch }) {
  return (
    <header className="flex items-center gap-4 border-b border-white/5 bg-[#15151f] px-4 py-3 sm:px-6">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
        <Gamepad2 className="h-5 w-5 text-fuchsia-600" strokeWidth={2.5} />
      </div>

      <div className="relative w-full max-w-2xl flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search 858,625 games"
          className="w-full rounded-lg border border-white/5 bg-white/5 py-2 pl-9 pr-8 text-sm text-white/90 placeholder:text-white/40 outline-none focus:ring-1 focus:ring-fuchsia-500/60"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={darkMode}
        onClick={() => setDarkMode((d) => !d)}
        className="ml-auto flex shrink-0 items-center gap-2 text-sm text-white/80"
      >
        <span className="hidden sm:inline">Dark Mode</span>
        <span
          className="relative inline-block shrink-0 rounded-full transition-colors duration-200"
          style={{
            width: 44,
            height: 24,
            backgroundColor: darkMode ? "#10b981" : "rgba(255,255,255,0.15)",
          }}
        >
          <span
            className="absolute rounded-full bg-white shadow transition-all duration-200"
            style={{
              width: 20,
              height: 20,
              top: 2,
              left: darkMode ? 22 : 2,
            }}
          />
        </span>
      </button>
    </header>
  );
}
