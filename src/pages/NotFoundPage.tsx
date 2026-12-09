// Bulunamayan sayfalar için basit bir 404 ekranı.

import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold text-white">Sayfa bulunamadı</h1>
      <p className="mt-3 text-slate-300">Aradığın sayfa yok veya taşınmış olabilir.</p>
      <Link to="/" className="mt-6 inline-block text-sky-400 hover:underline">
        Ana sayfaya dön
      </Link>
    </div>
  )
}

export default NotFoundPage
