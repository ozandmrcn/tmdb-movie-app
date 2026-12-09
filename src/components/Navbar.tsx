// Üst menü bileşeni.
// Sayfalar arası geçiş linkleri ve favori sayısı burada duruyor.

import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'

function Navbar() {
  const favorites = useSelector((state: RootState) => state.favorites)

  // Aktif linki biraz daha belirgin göstermek için.
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${
      isActive ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`

  return (
    <header className="border-b border-slate-800 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xl font-bold text-white">
          Film Uygulaması
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={linkClass} end>
            Ana Sayfa
          </NavLink>
          <NavLink to="/favoriler" className={linkClass}>
            Favoriler ({favorites.length})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
