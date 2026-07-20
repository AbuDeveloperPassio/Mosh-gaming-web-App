import { useState } from "react";
import { Heart, ThumbsUp } from "lucide-react";
import { PLATFORM_LABEL } from "../data/games.js";


function scoreColor(score) {
  if (score >= 90) return "bg-emerald-500/90 text-white";
  if (score >= 75) return "bg-lime-500/90 text-[#15151f]";
  return "bg-amber-500/90 text-[#15151f]";
}

const FALLBACK_IMG =
  "https://placehold.co/600x400/1e1e29/6b6b7a?text=No+Image";

export default function GameCard({ game }) {
  const [liked, setLiked] = useState(false);
  const [imgSrc, setImgSrc] = useState(game.cover);

  return (
    <div className="overflow-hidden rounded-xl bg-[#1e1e29] transition-transform hover:-translate-y-0.5">
      <div className="relative h-40 w-full sm:h-44">
        <img
          src={imgSrc}
          alt={game.title}
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMG)}
          className="h-full w-full object-cover"
        />
        <span
          className={`absolute right-2 top-2 rounded-md px-2 py-0.5 text-xs font-bold ${scoreColor(
            game.score
          )}`}
        >
          {game.score}
        </span>
      </div>

      <div className="p-3">
        <div className="mb-2 flex items-center gap-1.5">
          {game.platforms.map((p) => (
            <span
              key={p}
              title={PLATFORM_LABEL[p]}
              className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/60"
            >
              {p}
            </span>
          ))}
        </div>

        <p className="mb-2 flex flex-wrap items-center gap-1 text-sm font-bold leading-snug text-white">
          {game.title}
          {game.liked && (
            <ThumbsUp className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" />
          )}
        </p>

        <button
          onClick={() => setLiked((v) => !v)}
          aria-label="Toggle like"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-rose-400 hover:text-rose-400"
        >
          <Heart
            className={`h-3.5 w-3.5 ${liked ? "fill-rose-500 text-rose-500" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}
