// Favorilere eklenen filmleri gösteren sayfa.
// Burada API yok, listeyi Redux store'dan okuyup gösteriyoruz.

import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import MovieCard from '../components/MovieCard'
import type { RootState } from '../store/store'

function FavoritesPage() {
  const favorites = useSelector((state: RootState) => state.favorites)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Favorilerim</h1>

      {favorites.length === 0 ? (
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-300">
          <p>Henüz favori film eklemedin.</p>
          <Link to="/" className="mt-3 inline-block text-sky-400 hover:underline">
            Ana sayfaya dön
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoritesPage
