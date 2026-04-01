// Starter Code

import SongCard from '../components/SongCard'

function PlaylistPage({ songs, setCurrentTrack }) {
  return (
    <main style={{ padding: '1.5rem', marginLeft: '70px', paddingBottom: '270px' }}>
      <h2 style={{ color: '#fff' }}>Your Playlist</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {/* Create mapper for SongCard and add details via props */}
        </div>

      </div>
    </main>
  )
}

export default PlaylistPage