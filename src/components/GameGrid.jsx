import GameCard from "./GameCard.jsx";

export default function GameGrid({ games }) {
  if (games.length === 0) {
    return (
      <div className="rounded-xl border border-white/5 bg-white/5 px-6 py-16 text-center text-white/60">
        No games match your filters. Try clearing search, genre, or platforms.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {games.map((g) => (
        <GameCard key={g.id} game={g} />
      ))}
    </div>
  );
}
