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
      <Link to="/"         style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>🏠</Link>
      <Link to="/playlist" style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>📋</Link>
      <Link to="/player"   style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>🎵</Link>
      <Link to="/add"      style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>➕</Link>
    </nav>
  )
}

export default Navbar