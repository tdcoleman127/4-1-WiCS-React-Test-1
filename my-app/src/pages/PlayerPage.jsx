import SongCard from '../components/SongCard'

function PlayerPage({ songs, setCurrentTrack }) {
  return (
    <main style={{ padding: '1.5rem', marginLeft: '70px', paddingBottom: '270px', color: '#fff' }}>
      <h2>Player</h2>
      <p style={{ color: '#aaa', fontSize: '0.85rem' }}>Click a song to play it</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {songs.map((song) => (
          <SongCard
            key={song.id}
            title={song.title}
            artist={song.artist}
            image={song.image}
            onPlay={() => setCurrentTrack(song.trackId)}
          />
        ))}
      </div>
    </main>
  )
}

export default PlayerPage