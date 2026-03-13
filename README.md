# Quotidian — Quote Generator

A real-world quote generator with live API, categories, favorites, and offline fallback.

## Project Structure

```
quote-generator/
├── index.html          # Main HTML entry point
├── css/
│   └── style.css       # All styles (dark editorial theme)
├── js/
│   ├── api.js          # ZenQuotes API integration + fallback
│   ├── favorites.js    # localStorage favorites management
│   └── app.js          # Main app controller
└── README.md
```

## Features

- **Live quotes** from [ZenQuotes API](https://zenquotes.io) (free, no API key needed)
- **6 categories**: Inspire, Life, Wisdom, Success, Love, Happiness
- **Save favorites** — persisted in localStorage
- **Copy to clipboard** — one-click copy
- **Offline fallback** — 20 curated quotes shown if API is unreachable
- **Zero dependencies** — vanilla HTML/CSS/JS

## How to Run

Simply open `index.html` in any modern browser. No build step required.

> The app uses `api.allorigins.win` as a CORS proxy to reach ZenQuotes from the browser.
> If deployed on a server, you can call ZenQuotes directly from the backend.

## API Details

- **Provider**: ZenQuotes (`https://zenquotes.io`)
- **Auth**: None required
- **Rate limit**: ~5 requests/30 seconds per IP
- **CORS proxy**: `https://api.allorigins.win/get?url=...`
