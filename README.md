# Game Library

A dark-mode game browsing UI built with React (Vite) + Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Navbar.jsx       Logo, search bar, dark mode toggle
    Sidebar.jsx       Scrollable genre list
    FilterBar.jsx      "Order by" / "Platforms" dropdowns
    GameCard.jsx      Single game card (cover, platforms, score, like button)
    GameGrid.jsx      Responsive grid of GameCard
    GameLibrary.jsx     Top-level page that composes everything
  data/
    games.js        Genre + game data (edit this to add real games/covers)
  App.jsx
  main.jsx
  index.css        Tailwind directives
```

## Swapping in real cover art

Each game in `src/data/games.js` has a `cover` field currently set to a CSS
gradient placeholder. Replace it with a real image URL (for example from the
[RAWG API](https://rawg.io/apidocs)) and update `GameCard.jsx` to render an
`<img>` instead of the gradient `<div>` background if you want real box art.
