// Starter Code

import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{
      background: '#000',
      borderRight: '3px solid var(--accent)',
      padding: '1rem 0.75rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: '50px'
    }}>
      {/* Add default Link components to Navbar for Home, Playlist, Song Player, and Add Song pages */}
    </nav>
  )
}

export default Navbar