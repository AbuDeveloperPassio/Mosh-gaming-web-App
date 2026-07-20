import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';


export const GENRES = [
  "Action",
  "Adventure",
  "Arcade",
  "Board Games",
  "Card",
  "Casual",
  "Educational",
  "Family",
  "Fighting",
  "Indie",
  "Massively Multiplayer",
  "Platformer",
  "Puzzle",
  "Racing",
];

const GENRE_COLOR = {
  Action: "#7c3aed",
  Adventure: "#0891b2",
  Arcade: "#65a30d",
  "Board Games": "#57534e",
  Card: "#b45309",
  Casual: "#ea580c",
  Educational: "#2563eb",
  Family: "#db2777",
  Fighting: "#dc2626",
  Indie: "#4d7c0f",
  "Massively Multiplayer": "#0284c7",
  Platformer: "#78716c",
  Puzzle: "#9333ea",
  Racing: "#ca8a04",
};

export const GENRE_LIST = GENRES.map((name) => ({
  name,
  color: GENRE_COLOR[name],
}));

// Every card gets a real, always-loading <img> — a generated placeholder
// keyed to the game's palette and title, via placehold.co. Swap `cover` for
// a live box-art URL (e.g. from the RAWG API: https://rawg.io/apidocs)
// whenever you're ready to use real artwork; the <img onError> fallback in
// GameCard.jsx will keep the layout safe either way.
function coverUrl(bg, fg, label) {
  return `https://placehold.co/600x400/${bg}/${fg}?font=roboto&text=${encodeURIComponent(
    label
  )}`;
}

export const GAMES = [
  {
    id: 1,
    title: "Grand Theft Auto V",
    score: 92,
    liked: true,
    genre: "Action",
    platforms: ["PC", "PS", "XB"],
    cover: img1,
  },
  {
    id: 2,
    title: "The Witcher 3: Wild Hunt",
    score: 92,
    liked: true,
    genre: "Adventure",
    platforms: ["PC", "PS", "XB", "NS"],
    cover: img2,
  },
  {
    id: 3,
    title: "Portal 2",
    score: 95,
    liked: true,
    genre: "Puzzle",
    platforms: ["PC", "PS", "XB", "SW", "LX"],
    cover: img1,
  },
  {
    id: 4,
    title: "Tomb Raider",
    score: 86,
    liked: false,
    genre: "Action",
    platforms: ["PC", "PS", "XB", "SW"],
    cover: img2,
  },
  {
    id: 5,
    title: "Counter-Strike",
    score: 88,
    liked: false,
    genre: "Action",
    platforms: ["PC", "LX"],
   cover: img1,
  },
  {
    id: 6,
    title: "Mirror's Edge",
    score: 81,
    liked: false,
    genre: "Platformer",
    platforms: ["PC", "PS", "XB"],
   cover: img2,
  },
  {
    id: 7,
    title: "Limbo",
    score: 90,
    liked: false,
    genre: "Puzzle",
    platforms: ["PC", "PS", "XB", "NS"],
    cover: img1,
  },
  {
    id: 8,
    title: "Batman: Arkham City",
    score: 91,
    liked: false,
    genre: "Action",
    platforms: ["PC", "PS", "XB"],
   cover: img2,
  },
  {
    id: 9,
    title: "Rocket League",
    score: 86,
    liked: false,
    genre: "Racing",
    platforms: ["PC", "PS", "XB", "NS"],
    cover: img1,
  },
  {
    id: 10,
    title: "Stardew Valley",
    score: 89,
    liked: true,
    genre: "Indie",
    platforms: ["PC", "PS", "XB", "NS"],
    cover: img2,
  },
  {
    id: 11,
    title: "Overcooked! 2",
    score: 82,
    liked: false,
    genre: "Family",
    platforms: ["PC", "PS", "XB", "NS"],
    cover: img1,
  },
  {
    id: 12,
    title: "Chess Ultra",
    score: 74,
    liked: false,
    genre: "Board Games",
    platforms: ["PC", "PS", "XB"],
   cover: img2,
  },
];

export const PLATFORM_LABEL = {
  PC: "Windows",
  PS: "PlayStation",
  XB: "Xbox",
  NS: "Switch",
  SW: "Steam",
  LX: "Linux",
};

export const PLATFORM_LIST = Object.keys(PLATFORM_LABEL);

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "score-desc", label: "Highest Rated" },
  { value: "score-asc", label: "Lowest Rated" },
];
