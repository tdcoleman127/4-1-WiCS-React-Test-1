import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar       from './components/Navbar'
import SongPlayer   from './components/SongPlayer'
import HomePage     from './pages/HomePage'
import PlaylistPage from './pages/PlaylistPage'
import PlayerPage   from './pages/PlayerPage'
import AddSongPage  from './pages/AddSongPage'

const initialSongs = [
  { id: 1, title: 'Ghost',       artist: 'Justin Bieber', trackId: 'Fp8msa5uYsc', image: 'https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a' },
  { id: 2, title: '7 Years',     artist: 'Lukas Graham',  trackId: 'LHCob76kigA', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEMB2ia5HxdiVvBmfBfomdTqIFni1e7INZsA&s' },
  { id: 3, title: 'Black Magic', artist: 'Little Mix',    trackId: 'MkElfR_NPBI', image: 'https://i.scdn.co/image/ab67616d0000b273c6e0126da7f7476dd752b926' },
]

function App() {
  const [songs, setSongs]               = useState(initialSongs)
  const [currentTrack, setCurrentTrack] = useState(null)

  function addSong(newSong) {
    setSongs([...songs, { ...newSong, id: Date.now() }])
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"         element={<HomePage     songs={songs} setCurrentTrack={setCurrentTrack} />} />
        <Route path="/playlist" element={<PlaylistPage songs={songs} setCurrentTrack={setCurrentTrack} />} />
        <Route path="/player"   element={<PlayerPage   songs={songs} setCurrentTrack={setCurrentTrack} />} />
        <Route path="/add"      element={<AddSongPage  addSong={addSong} />} />
      </Routes>
      <SongPlayer trackId={currentTrack} />
    </>
  )
}

export default App