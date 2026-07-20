import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { PLATFORM_LIST, PLATFORM_LABEL, SORT_OPTIONS } from "../data/games.js";

function useClickOutside(ref, onOutside) {
  useEffect(() => {
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) onOutside();
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [ref, onOutside]);
}

function OrderByDropdown({ sortBy, setSortBy }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  const current = SORT_OPTIONS.find((o) => o.value === sortBy) ?? SORT_OPTIONS[0];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
      >
        Order by: <span className="font-semibold text-white">{current.label}</span>
        <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 z-20 mt-2 w-48 overflow-hidden rounded-lg border border-white/10 bg-[#1e1e29] shadow-xl">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setSortBy(opt.value);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-white/10 ${
                opt.value === sortBy ? "text-fuchsia-400" : "text-white/80"
              }`}
            >
              {opt.label}
              {opt.value === sortBy && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PlatformsDropdown({ selectedPlatforms, setSelectedPlatforms }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  function toggle(p) {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  const label =
    selectedPlatforms.length === 0
      ? "Platforms"
      : `Platforms (${selectedPlatforms.length})`;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
      >
        {label}
        <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 z-20 mt-2 w-52 overflow-hidden rounded-lg border border-white/10 bg-[#1e1e29] p-1 shadow-xl">
          {PLATFORM_LIST.map((p) => {
            const checked = selectedPlatforms.includes(p);
            return (
              <button
                key={p}
                onClick={() => toggle(p)}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm text-white/80 hover:bg-white/10"
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded border ${
                    checked ? "border-fuchsia-500 bg-fuchsia-500" : "border-white/30"
                  }`}
                >
                  {checked && <Check className="h-3 w-3 text-white" />}
                </span>
                {PLATFORM_LABEL[p]}
              </button>
            );
          })}
          {selectedPlatforms.length > 0 && (
            <button
              onClick={() => setSelectedPlatforms([])}
              className="mt-1 w-full rounded-md px-2 py-1.5 text-left text-xs text-fuchsia-400 hover:bg-white/10"
            >
              Clear platforms
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function FilterBar({
  sortBy,
  setSortBy,
  selectedPlatforms,
  setSelectedPlatforms,
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      <OrderByDropdown sortBy={sortBy} setSortBy={setSortBy} />
      <PlatformsDropdown
        selectedPlatforms={selectedPlatforms}
        setSelectedPlatforms={setSelectedPlatforms}
      />
    </div>
  );
}
