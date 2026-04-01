# YouTube Playlist Sorter (Minimal Scaffold)

This is a ready-to-run minimal full-stack scaffold:
- **Backend:** Express API (`backend/`) on port `4000`
- **Frontend:** React + Vite UI (`frontend/`) on port `5173`

## MacBook quick start (Terminal)

From repo root:

```bash
npm install --prefix backend
npm install --prefix frontend
npm run ui
```

Then open:
- http://localhost:5173

`npm run ui` starts **both** backend and frontend from one terminal command.

To stop both servers, press `Ctrl + C` once.

## Available demo API endpoints

- `GET /health`
- `GET /api/playlists`
- `POST /api/playlists/:id/sync`

## Next steps

1. Add Google OAuth login flow.
2. Connect YouTube Data API for real playlist/video ingestion.
3. Persist playlists/videos/rules in a database.
4. Implement continuous sorting worker.
