// Starter Code

function SongCard({ title, artist, image, onPlay }) {
  return (
    <div
      onClick={onPlay}
      style={{
        background: '#282828',
        borderRadius: '8px',
        padding: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        color: '#fff',
        cursor: onPlay ? 'pointer' : 'default'
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }}
      />
      <div>
        <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.85rem' }}>{title}</p>
        <p style={{ margin: 0, color: '#aaa', fontSize: '0.75rem' }}>{artist}</p>
      </div>

      {/* Add info for the image and song title for a song card */}
      {/* Add song title and artist details for song card */}
    </div>
  )
}

export default SongCard