# Movie App

A simple movie search app built with Vue 3, Vue Router, and Vite.

This project uses the OMDb API to let users:

- search for movies
- browse results as cards
- open a dedicated details page for each movie

## Live Preview (Local)

Run the app locally with Vite:

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the local URL shown in your terminal (usually http://localhost:5173).

## Features

- Movie search with OMDb API
- Featured hero movie card on the home page
- Dynamic route for movie details (/movie/:id)
- Responsive movie list layout

## Tech Stack

- Vue 3
- Vue Router 4
- Vite 6
- OMDb API

## Project Structure

```text
movie-app/
├─ src/
│  ├─ App.vue
│  ├─ main.js
│  ├─ style.css
│  ├─ components/
│  │  └─ ButtonComponent.vue
│  └─ views/
│     ├─ home.vue
│     └─ MovieDetail.vue
├─ public/
├─ index.html
├─ package.json
└─ vite.config.js
```

## Available Scripts

- npm run dev: Start development server
- npm run build: Build production files
- npm run preview: Preview production build locally

## API Notes

The app currently uses a hardcoded OMDb API key inside:

- src/views/home.vue
- src/views/MovieDetail.vue

For production, move the key to an environment variable.

Example:

1. Create a .env file:

```bash
VITE_OMDB_API_KEY=your_key_here
```

2. Use it in code:

```js
const apiKey = import.meta.env.VITE_OMDB_API_KEY;
```

## Build for Production

```bash
npm run build
```

The output will be generated in the dist folder.

## Future Improvements

- Add loading and error states for API requests
- Add pagination for search results
- Add favorites/watchlist using local storage
- Improve accessibility and keyboard navigation

## License

This project is open source and available under the MIT License.
