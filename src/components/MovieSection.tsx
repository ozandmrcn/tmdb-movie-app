// Başlık ve film listesini birlikte gösteren bölüm bileşeni.
// Mobilde yana kaydırma, geniş ekranda grid kullanıyoruz.

import type { Movie } from '../types/movie'
import ErrorMessage from './ErrorMessage'
import Loading from './Loading'
import MovieCard from './MovieCard'

interface MovieSectionProps {
  title: string
  movies?: Movie[]
  isLoading: boolean
  isError: boolean
}

function MovieSection({ title, movies, isLoading, isError }: MovieSectionProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-white sm:text-2xl">{title}</h2>

      {isLoading && <Loading />}
      {isError && <ErrorMessage />}

      {/* Veri geldiyse kartları basıyoruz */}
      {!isLoading && !isError && movies && (
        <div className="flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}

export default MovieSection
