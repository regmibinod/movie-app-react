import { Routes, Route, Navigate } from 'react-router-dom'

import MainLayout from './components/layout/MainLayout'

import Home from './pages/Home'
import Discover from './pages/Discover'
import MovieDetails from './pages/MovieDetails'
import Favourites from './pages/Favourites'
import Watchlist from './pages/Watchlist'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/discover" element={<Discover />} />

        <Route path="/movie/:id" element={<MovieDetails />} />

        <Route path="/favourites" element={<Favourites />} />

        <Route path="/watchlist" element={<Watchlist />} />

        <Route path="/about" element={<About />} />

        <Route path="/404" element={<NotFound />} />
      </Route>

      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default App