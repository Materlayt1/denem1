# Kurulum & Dağıtım Notları

## Kurulum
1. `cp .env.example .env` ve değerleri doldurun.
2. `pnpm i`
3. `pnpm db:migrate && pnpm db:seed`
4. `pnpm dev` ile geliştirme ortamını başlatın.

## Docker
`docker-compose up -d` ile Postgres + App ayağa kalkar.

## KVKK Sayfaları
- `/legal/kvkk`, `/legal/privacy`, `/legal/cookies`

## Hesap Silme Akışı
- `/app/api/account/delete` endpoint'i **gecikmeli** (7 gün) soft-delete uygular.
- `DELETE_MODE=immediate` ile **kalıcı** silme moduna geçebilirsiniz.
- Soft-delete modunda 7 gün sonra `prisma` scripti ile purge yapmanız gerekir.

## 301 Yönlendirmeleri
`next.config.mjs` içine eski URL -> yeni URL eşlemelerini ekleyin:
```js
export default {
  async redirects() {
    return [
      { source: '/eski-yol', destination: '/yeni-yol', permanent: true },
    ]
  },
}
```

## Sentry
`SENTRY_DSN` tanımlayarak client/server hatalarını toplayan adapter'ı aktif edin (örnek adapter /src/lib altında).

## Kabul Kontrol Listesi
- E2E: kayıt/giriş, ilan oluştur, arama, başvuru, hesap sil akışları
- Güvenlik: CSP, rate-limit, CSRF, bot koruma
- A11y: axe-core ile sıfır ihlal
- Lighthouse hedefleri: Perf ≥ 90, SEO ≥ 95, A11y ≥ 95 (mobil/masaüstü)
