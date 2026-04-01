// Starter Code

import { Link } from 'react-router-dom'
import SongCard from '../components/SongCard'

function HomePage({ songs, setCurrentTrack }) {
  return (
    <main style={{ padding: '1.5rem', marginLeft: '70px', paddingBottom: '270px' }}>
      <h2 style={{ color: '#fff' }}>Make Your Mix</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {/* Create mapper for SongCard and add details via props */}
      </div>

      <Link to="/add">
        <button style={{
          marginTop: '1.5rem',
          background: 'var(--accent)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          fontSize: '1.5rem',
          color: '#fff',
          cursor: 'pointer'
        }}>+</button>
      </Link>
    </main>
  )
}

export default HomePage