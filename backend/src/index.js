import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const playlists = [
  {
    id: 'demo-playlist-1',
    title: 'My Demo Playlist',
    videoCount: 1500,
    lastSyncedAt: null,
  },
];

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/playlists', (_req, res) => {
  res.json(playlists);
});

app.post('/api/playlists/:id/sync', (req, res) => {
  const playlist = playlists.find((p) => p.id === req.params.id);

  if (!playlist) {
    return res.status(404).json({ error: 'Playlist not found' });
  }

  playlist.lastSyncedAt = new Date().toISOString();

  return res.json({
    message: 'Sync completed (stub)',
    playlist,
  });
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
