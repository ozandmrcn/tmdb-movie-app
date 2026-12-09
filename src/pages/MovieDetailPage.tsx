// Seçilen filmin detaylarını gösteren sayfa.

import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import FavoriteButton from '../components/FavoriteButton'
import Loading from '../components/Loading'
import { useGetMovieDetailQuery } from '../store/tmdbApi'
import type { Movie } from '../types/movie'

const posterBaseUrl = 'https://image.tmdb.org/t/p/w500'

function MovieDetailPage() {
  // URL'deki /film/:id kısmından film id'sini alıyoruz.
  const { id } = useParams()
  const movieId = Number(id)

  // id sayı değilse istek atmadan hata gösteriyoruz.
  const skip = !id || Number.isNaN(movieId)
  const { data: movie, isLoading, isError } = useGetMovieDetailQuery(movieId, {
    skip,
  })

  if (skip) {
    return <ErrorMessage mesaj="Geçersiz film bilgisi." />
  }

  if (isLoading) {
    return <Loading />
  }

  if (isError || !movie) {
    return <ErrorMessage />
  }

  // Favori butonu Movie tipini bekliyor; detay objesinden gereken alanları alıyoruz.
  const favoriteMovie: Movie = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
    overview: movie.overview,
  }

  const yil = movie.release_date ? movie.release_date.slice(0, 4) : '-'
  const puan = movie.vote_average ? movie.vote_average.toFixed(1) : '-'
  const sure = movie.runtime ? `${movie.runtime} dk` : 'Bilinmiyor'
  const turler = movie.genres.length > 0 ? movie.genres.map((g) => g.name).join(', ') : 'Tür bilgisi yok'
  const ozet = movie.overview?.trim()
    ? movie.overview
    : 'Bu film için Türkçe özet bulunmuyor.'

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-block text-sm text-sky-400 hover:underline">
        ← Geri Dön
      </Link>

      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <div className="overflow-hidden rounded-lg bg-slate-800">
          {movie.poster_path ? (
            <img
              src={`${posterBaseUrl}${movie.poster_path}`}
              alt={movie.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center text-slate-400">
              Görsel yok
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">{movie.title}</h1>
              {movie.tagline && (
                <p className="mt-1 text-slate-400">{movie.tagline}</p>
              )}
            </div>
            <FavoriteButton movie={favoriteMovie} />
          </div>

          <div className="flex flex-wrap gap-2 text-sm text-slate-300">
            <span className="rounded bg-slate-800 px-2 py-1">Yıl: {yil}</span>
            <span className="rounded bg-slate-800 px-2 py-1">Puan: {puan}</span>
            <span className="rounded bg-slate-800 px-2 py-1">Süre: {sure}</span>
          </div>

          <p className="text-sm text-slate-300">
            <span className="font-semibold text-slate-100">Türler: </span>
            {turler}
          </p>

          <div>
            <h2 className="mb-2 text-lg font-semibold text-white">Özet</h2>
            <p className="leading-7 text-slate-300">{ozet}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailPage
