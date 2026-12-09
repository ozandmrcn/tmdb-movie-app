// Yükleniyor durumunu göstermek için küçük bir bileşen.

interface LoadingProps {
  mesaj?: string
}

function Loading({ mesaj = 'Yükleniyor...' }: LoadingProps) {
  return <p className="py-8 text-center text-slate-300">{mesaj}</p>
}

export default Loading
