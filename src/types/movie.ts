// TMDB'den gelen film verilerinin tipleri burada.
// API cevaplarını da burada tanımlıyoruz ki her yerde aynı tipi kullanalım.

export interface Movie {
  id: number
  title: string
  poster_path: string | null
  vote_average: number
  release_date: string
  overview: string
}

export interface Genre {
  id: number
  name: string
}

export interface MovieDetail extends Movie {
  genres: Genre[]
  runtime: number | null
  tagline: string
  backdrop_path: string | null
}

export interface MovieListResponse {
  results: Movie[]
}
