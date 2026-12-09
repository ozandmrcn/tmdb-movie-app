// Redux store ayarı.
// Hem TMDB API'sini hem de favori listesini burada bağlıyoruz.

import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './favoritesSlice'
import { tmdbApi } from './tmdbApi'

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    [tmdbApi.reducerPath]: tmdbApi.reducer,
  },
  // RTK Query'nin cache ve istek işleri için kendi middleware'ini ekliyoruz.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tmdbApi.middleware),
})

// Favoriler değişince localStorage'a yazıyoruz.
store.subscribe(() => {
  const state = store.getState()
  localStorage.setItem('favorites', JSON.stringify(state.favorites))
})

// Tipleri bileşenlerde kullanmak için dışarı açıyoruz.
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
