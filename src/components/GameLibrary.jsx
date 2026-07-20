import { useMemo, useState } from "react";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import FilterBar from "./FilterBar.jsx";
import GameGrid from "./GameGrid.jsx";
import { GAMES } from "../data/games.js";

export default function GameLibrary() {
  const [darkMode, setDarkMode] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [sortBy, setSortBy] = useState("relevance");

  const filteredGames = useMemo(() => {
    let list = GAMES.filter((g) => {
      const matchesSearch = g.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesGenre = !selectedGenre || g.genre === selectedGenre;
      const matchesPlatforms =
        selectedPlatforms.length === 0 ||
        selectedPlatforms.some((p) => g.platforms.includes(p));
      return matchesSearch && matchesGenre && matchesPlatforms;
    });

    switch (sortBy) {
      case "name-asc":
        list = [...list].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        list = [...list].sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "score-desc":
        list = [...list].sort((a, b) => b.score - a.score);
        break;
      case "score-asc":
        list = [...list].sort((a, b) => a.score - b.score);
        break;
      default:
        break;
    }

    return list;
  }, [search, selectedGenre, selectedPlatforms, sortBy]);

  return (
    <div
      className={`min-h-screen w-full font-sans ${
        darkMode ? "bg-[#0f0f16] text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        search={search}
        setSearch={setSearch}
      />
      <div className="flex">
        <Sidebar selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} />
        <main className="flex-1 px-4 py-6 sm:px-6">
          <div className="mb-5 flex items-center justify-between">
            <h1 className="text-3xl font-extrabold sm:text-4xl">Games</h1>
            <span className="text-sm text-white/50">
              {filteredGames.length} result{filteredGames.length !== 1 ? "s" : ""}
            </span>
          </div>
          <FilterBar
            sortBy={sortBy}
            setSortBy={setSortBy}
            selectedPlatforms={selectedPlatforms}
            setSelectedPlatforms={setSelectedPlatforms}
          />
          <GameGrid games={filteredGames} />
        </main>
      </div>
    </div>
  );
}
