// Starter Code

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddSongPage({ addSong }) {
  const [title,   setTitle]   = useState('')
  const [artist,  setArtist]  = useState('')
  const [image,   setImage]   = useState('')
  const [trackId, setTrackId] = useState('')
  const navigate = useNavigate()

  function handleAdd() {
    if (!title || !artist) return
    addSong({ title, artist, image, trackId })
    navigate('/')
  }

  const inputStyle = {
    background: '#282828',
    border: '1px solid var(--accent)',
    borderRadius: '6px',
    color: '#fff',
    padding: '0.5rem',
    width: '100%',
    marginTop: '0.25rem'
  }

  return (
    <main style={{ padding: '1.5rem', marginLeft: '70px', maxWidth: '400px', paddingBottom: '270px' }}>
      <h2 style={{ color: '#fff' }}>Add Your Song</h2>

      {/* Insert labels for song details here! */}

      <p style={{ color: '#555', fontSize: '0.72rem', marginTop: '0.25rem', marginBottom: '1.5rem' }}>
        From a YouTube URL — e.g. youtube.com/watch?v=<strong style={{ color: 'var(--accent)' }}>pqFXWcgDbsY</strong>
      </p>

      <button onClick={handleAdd} style={{
        background: 'var(--accent)',
        border: 'none',
        borderRadius: '20px',
        color: '#fff',
        padding: '0.6rem 1.5rem',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}>
        + Add Song
      </button>
      {/* Create add song button */}
    </main>
  )
}

export default AddSongPage