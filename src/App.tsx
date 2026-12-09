// Uygulamanın ana bileşeni.
// Sayfa yönlendirmelerini burada tanımlıyoruz.

import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import FavoritesPage from './pages/FavoritesPage'
import HomePage from './pages/HomePage'
import MovieDetailPage from './pages/MovieDetailPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Menü her sayfada görünsün diye route'ların dışında duruyor */}
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/film/:id" element={<MovieDetailPage />} />
          <Route path="/favoriler" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
