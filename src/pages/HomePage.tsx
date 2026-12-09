// Ana sayfa: üç film listesini burada gösteriyoruz.

import MovieSection from '../components/MovieSection'
import {
  useGetPopularQuery,
  useGetTopRatedQuery,
  useGetTrendingQuery,
} from '../store/tmdbApi'

function HomePage() {
  // Üç listeyi ayrı ayrı çekiyoruz; böylece biri hata verse diğerleri yine görünür.
  const topRated = useGetTopRatedQuery()
  const popular = useGetPopularQuery()
  const trending = useGetTrendingQuery()

  return (
    <div className="space-y-10">
      <MovieSection
        title="En Çok Puan Alanlar"
        movies={topRated.data}
        isLoading={topRated.isLoading}
        isError={topRated.isError}
      />

      <MovieSection
        title="Popüler Filmler"
        movies={popular.data}
        isLoading={popular.isLoading}
        isError={popular.isError}
      />

      <MovieSection
        title="Bu Günün Trendleri"
        movies={trending.data}
        isLoading={trending.isLoading}
        isError={trending.isError}
      />
    </div>
  )
}

export default HomePage
