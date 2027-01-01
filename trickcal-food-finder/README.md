# Trickcal Banquet Hall food finder

A small static page for picking Banquet Hall food in Trickcal: Chibi Go (Trickcal RE:VIVE). It lists the loved, liked and disliked foods of 137 apostles and 79 foods, with the game's icons.

**Live:** https://slop.n3tn0.de/trickcal-food-finder

![Overview](screenshots/overview.png)

## Features

- Search apostles by English or Korean name
- Switch to **Foods** to see which apostles love, like or dislike a dish
- Rarity and affection points for every food
- Sort an apostle's foods by **Affection** or by **Most points**
- Filter by race, personality, role and row, or show only apostles released on the Global server
- Light, dark and system theme

| Sorted by most points | Sorted by affection |
| --- | --- |
| ![Most points](screenshots/sort-most-points.png) | ![Affection](screenshots/sort-rarity.png) |

## Files

- `index.html`: the whole page (HTML, CSS and JS in one file)
- `data.json`: foods `f` as `[english, korean]`, apostles `c`, food rarities `g`
- `i/`, `p/`, `s/`, `t/`: food icons, apostle portraits, status icons, type icons
- `og.jpg`: link preview image

The apostle list is prerendered into `index.html` for search engines. After editing the page or `data.json`, run from the repo root:

```sh
npm i jsdom
node tools/prerender-food-finder.cjs trickcal-food-finder
```

## Sources

- Food preferences, food icons, apostle portraits and type icons: [Loot & Waifus](https://lootandwaifus.com/trickcal-chibi-go-favorite-foods/) by Sefhi
- Korean names, rarities, status icons and affection points: [Namu Wiki](https://namu.wiki/w/%ED%8A%B8%EB%A6%AD%EC%BB%AC%20%EB%A6%AC%EB%B0%94%EC%9D%B4%EB%B8%8C/%EC%BD%98%ED%85%90%EC%B8%A0) (Korean server, so points may differ on global)

English food names are unofficial translations of the Korean in-game names and may differ from the global server. Pull requests with the official global names are welcome.

## Disclaimer

Unofficial fan reference, not affiliated with EPIDGames or Bilibili. Trickcal: Chibi Go (Trickcal RE:VIVE) and all its characters, names and artwork are © EPIDGames.
