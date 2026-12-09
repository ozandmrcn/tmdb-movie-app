// TMDB isteklerini burada topluyoruz.
// RTK Query sayesinde yükleniyor/hata durumlarını ve veriyi hook'larla almak kolay oluyor.

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Movie, MovieDetail, MovieListResponse } from '../types/movie'

export const tmdbApi = createApi({
  reducerPath: 'tmdbApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.themoviedb.org/3',
    // TMDB token'ını .env içindeki VITE_TMDB_TOKEN'dan alıyoruz.
    prepareHeaders: (headers) => {
      const token = import.meta.env.VITE_TMDB_TOKEN
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      return headers
    },
  }),
  endpoints: (builder) => ({
    // En çok puan alan filmler
    getTopRated: builder.query<Movie[], void>({
      query: () => ({ url: '/movie/top_rated', params: { language: 'tr-TR' } }),
      // Liste cevabından sadece results dizisini alıyoruz, gerisi lazım değil.
      transformResponse: (response: MovieListResponse) => response.results,
    }),
    // Popüler filmler
    getPopular: builder.query<Movie[], void>({
      query: () => ({ url: '/movie/popular', params: { language: 'tr-TR' } }),
      transformResponse: (response: MovieListResponse) => response.results,
    }),
    // Günün trend filmleri
    getTrending: builder.query<Movie[], void>({
      query: () => ({ url: '/trending/movie/day', params: { language: 'tr-TR' } }),
      transformResponse: (response: MovieListResponse) => response.results,
    }),
    // Tek bir filmin detay bilgisi
    getMovieDetail: builder.query<MovieDetail, number>({
      query: (id) => ({ url: `/movie/${id}`, params: { language: 'tr-TR' } }),
    }),
  }),
})

// Hook'ları bileşenlerde kullanmak için dışarı açıyoruz.
export const {
  useGetTopRatedQuery,
  useGetPopularQuery,
  useGetTrendingQuery,
  useGetMovieDetailQuery,
} = tmdbApi
