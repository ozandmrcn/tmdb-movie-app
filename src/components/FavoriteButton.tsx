// Favoriye ekleme/çıkarma butonu.
// Kartın içinde kullanıldığı için tıklayınca detay sayfasına gitmesini engelliyoruz.

import type { MouseEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/favoritesSlice'
import type { RootState } from '../store/store'
import type { Movie } from '../types/movie'

interface FavoriteButtonProps {
  movie: Movie
}

function FavoriteButton({ movie }: FavoriteButtonProps) {
  const dispatch = useDispatch()
  const favorites = useSelector((state: RootState) => state.favorites)

  // Bu film favorilerde mi diye bakıyoruz.
  const favorideMi = favorites.some((item) => item.id === movie.id)

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // Butona basınca üstteki Link'e tıklanmış sayılmasın.
    event.preventDefault()
    event.stopPropagation()
    dispatch(toggleFavorite(movie))
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={favorideMi ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      title={favorideMi ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      className="rounded-full bg-slate-900/80 px-2 py-1 text-lg leading-none hover:bg-slate-800"
    >
      {favorideMi ? '❤️' : '🤍'}
    </button>
  )
}

export default FavoriteButton
