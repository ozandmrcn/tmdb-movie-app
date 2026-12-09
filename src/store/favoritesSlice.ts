// Favori filmleri tutan Redux slice'ı.
// Listeyi localStorage'a yazıyoruz ki sayfa yenilenince kaybolmasın.

import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Movie } from '../types/movie'

const STORAGE_KEY = 'favorites'

// localStorage'dan favorileri okumaya çalışıyoruz.
// Bir şeyler ters giderse (bozuk veri vs.) boş liste dönüyoruz.
function loadFavorites(): Movie[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return parsed as Movie[]
    }
    return []
  } catch {
    return []
  }
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: loadFavorites(),
  reducers: {
    // Film zaten favorideyse çıkar, yoksa ekle.
    toggleFavorite: (state, action: PayloadAction<Movie>) => {
      const index = state.findIndex((movie) => movie.id === action.payload.id)
      if (index !== -1) {
        state.splice(index, 1)
      } else {
        state.push(action.payload)
      }
    },
  },
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer
