import { useState, useEffect } from 'react'

function SongPlayer({ trackId }) {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (trackId && started) {
      setStarted(true)
    }
  }, [trackId])

  if (!trackId) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: '70px',
      right: 0,
      background: '#000',
      borderTop: '2px solid var(--accent)',
      zIndex: 100
    }}>
      {!started ? (
        <div style={{
          height: '250px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          <p style={{ color: '#aaa', margin: 0 }}>Ready to play</p>
          <button
            onClick={() => setStarted(true)}
            style={{
              background: 'var(--accent)',
              border: 'none',
              borderRadius: '50%',
              width: '60px',
              height: '60px',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#fff'
            }}
          >▶</button>
        </div>
      ) : (
        <iframe
          key={trackId}
          src={`https://www.youtube.com/embed/${trackId}?autoplay=1`}
          width="100%"
          height="250"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          style={{ border: 'none', display: 'block' }}
        />
      )}
    </div>
  )
}

export default SongPlayer