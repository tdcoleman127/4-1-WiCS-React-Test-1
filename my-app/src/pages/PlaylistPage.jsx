import SongCard from '../components/SongCard'

function PlaylistPage({ songs, setCurrentTrack }) {
  return (
    <main style={{ padding: '1.5rem', marginLeft: '70px', paddingBottom: '270px' }}>
      <h2 style={{ color: '#fff' }}>Your Playlist</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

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

      </div>
    </main>
  )
}

export default PlaylistPage