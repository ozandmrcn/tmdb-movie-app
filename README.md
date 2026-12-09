# Film Uygulaması

TMDB API kullanarak film listeleyen basit bir React uygulaması.

## Özellikler

- Ana sayfada en çok puan alan, popüler ve günün trend filmleri listelenir.
- Film kartına tıklayınca detay sayfası açılır.
- Filmler favorilere eklenip çıkarılabilir.
- Favoriler tarayıcıda saklanır, sayfa yenilense de kaybolmaz.

## Kullanılan Teknolojiler

- React + TypeScript
- Vite
- Redux Toolkit + RTK Query
- Tailwind CSS
- React Router

## Kurulum

1. Bağımlılıkları yükleyin:

```bash
npm install
```

2. Proje kökünde bir `.env` dosyası oluşturun ve TMDB token'ınızı ekleyin:

```env
VITE_TMDB_TOKEN=tmdb_read_access_token_buraya
```

Token'ı TMDB hesabınızdan (Ayarlar > API > API Read Access Token) alabilirsiniz.

3. Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Canlı Demo

- [Canlı Demo Linki](https://tmdbmovie-app.vercel.app/)
