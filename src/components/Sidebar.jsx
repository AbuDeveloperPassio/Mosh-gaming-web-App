import { GENRE_LIST } from "../data/games.js";

export default function Sidebar({ selectedGenre, setSelectedGenre }) {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-white/5 bg-[#15151f] px-4 py-5 md:block">
      <div className="mb-3 flex items-center justify-between px-2">
        <h2 className="text-sm font-bold text-white/90">Genres</h2>
        {selectedGenre && (
          <button
            onClick={() => setSelectedGenre(null)}
            className="text-xs text-fuchsia-400 hover:text-fuchsia-300"
          >
            Clear
          </button>
        )}
      </div>
      <ul className="max-h-[calc(100vh-140px)] space-y-1 overflow-y-auto pr-1 [scrollbar-width:thin]">
        {GENRE_LIST.map((g) => {
          const active = selectedGenre === g.name;
          return (
            <li key={g.name}>
              <button
                onClick={() => setSelectedGenre(active ? null : g.name)}
                className={`flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
                  active
                    ? "bg-fuchsia-600/20 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span
                  className="h-7 w-7 shrink-0 rounded-md"
                  style={{ background: g.color }}
                />
                <span className="truncate">{g.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
