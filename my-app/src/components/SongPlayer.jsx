// Starter Code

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

        {/* Add iFrame functionality to play song from YouTube
         at the bottom of the screen */}

      )}
    </div>
  )
}

export default SongPlayer