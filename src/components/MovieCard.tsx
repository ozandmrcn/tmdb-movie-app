// Tek bir filmi kart olarak gösteren bileşen.
// Postere tıklayınca detay sayfasına gider.

import { Link } from 'react-router-dom'
import type { Movie } from '../types/movie'
import FavoriteButton from './FavoriteButton'

interface MovieCardProps {
  movie: Movie
}

const posterBaseUrl = 'https://image.tmdb.org/t/p/w500'

function MovieCard({ movie }: MovieCardProps) {
  // Yıl bilgisini tarih stringinden çekiyoruz; yoksa kısa bir çizgi gösteriyoruz.
  const yil = movie.release_date ? movie.release_date.slice(0, 4) : '-'
  const puan = movie.vote_average ? movie.vote_average.toFixed(1) : '-'

  return (
    <Link
      to={`/film/${movie.id}`}
      className="group flex w-40 shrink-0 flex-col overflow-hidden rounded-lg bg-slate-900 shadow-sm ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-slate-600 sm:w-auto"
    >
      <div className="relative aspect-[2/3] bg-slate-800">
        {movie.poster_path ? (
          <img
            src={`${posterBaseUrl}${movie.poster_path}`}
            alt={movie.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          // Poster yoksa boş alan kalmasın diye basit bir yer tutucu gösteriyoruz.
          <div className="flex h-full w-full items-center justify-center px-2 text-center text-sm text-slate-400">
            Görsel yok
          </div>
        )}

        <div className="absolute right-2 top-2">
          <FavoriteButton movie={movie} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-100">
          {movie.title}
        </h3>
        <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
          <span>{yil}</span>
          <span>Puan: {puan}</span>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard
