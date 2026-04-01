import { useEffect, useState } from 'react';

export default function App() {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadPlaylists() {
    setLoading(true);
    const res = await fetch('/api/playlists');
    const data = await res.json();
    setPlaylists(data);
    setLoading(false);
  }

  async function syncPlaylist(id) {
    await fetch(`/api/playlists/${id}/sync`, { method: 'POST' });
    await loadPlaylists();
  }

  useEffect(() => {
    loadPlaylists();
  }, []);

  return (
    <main className="container">
      <h1>YouTube Playlist Sorter</h1>
      <p>Minimal scaffold is running. Next: OAuth + real YouTube APIs + sorting rules.</p>

      <section className="card">
        <h2>Tracked Playlists</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {playlists.map((playlist) => (
              <li key={playlist.id}>
                <strong>{playlist.title}</strong> ({playlist.videoCount} videos)
                <br />
                Last synced:{' '}
                {playlist.lastSyncedAt
                  ? new Date(playlist.lastSyncedAt).toLocaleString()
                  : 'Never'}
                <br />
                <button onClick={() => syncPlaylist(playlist.id)}>Sync now</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
