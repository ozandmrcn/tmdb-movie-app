// Hata durumunda kullanıcıya kısa bir mesaj gösteriyoruz.

interface ErrorMessageProps {
  mesaj?: string
}

function ErrorMessage({
  mesaj = 'Bir hata oluştu, lütfen tekrar dene.',
}: ErrorMessageProps) {
  return (
    <p className="rounded-md border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
      {mesaj}
    </p>
  )
}

export default ErrorMessage
