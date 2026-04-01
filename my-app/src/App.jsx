import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar       from './components/Navbar'
import HomePage     from './pages/HomePage'
import PlaylistPage from './pages/PlaylistPage'
import AddSongPage  from './pages/AddSongPage'

const initialSongs = [
  { id: 1, title: 'Ghost',       artist: 'Justin Bieber', image: 'https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a' },
  { id: 2, title: '7 Years',     artist: 'Lukas Graham',  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEMB2ia5HxdiVvBmfBfomdTqIFni1e7INZsA&s' },
  { id: 3, title: 'Black Magic', artist: 'Little Mix',    image: 'https://i.scdn.co/image/ab67616d0000b273c6e0126da7f7476dd752b926' },
]

function App() {
  const [songs, setSongs] = useState(initialSongs)

  function addSong(newSong) {
    setSongs([...songs, { ...newSong, id: Date.now() }])
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"         element={<HomePage songs={songs} />} />
        <Route path="/playlist" element={<PlaylistPage songs={songs} />} />
        <Route path="/add"      element={<AddSongPage addSong={addSong} />} />
      </Routes>
    </>
  )
}

export default App