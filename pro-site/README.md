# Profesyonel Site — Baştan Uca Analiz, Yeniden Kurulum, Teslim

Bu repo; Next.js 14 (App Router) + TypeScript + Prisma + PostgreSQL mimarisi ile kurulu,
KVKK/SEO/A11y uyumlu, testli ve Docker destekli bir **iş ilan** platformu iskeletidir.

## Stack
- Next.js 14 (App Router) + TypeScript
- Prisma ORM + PostgreSQL
- NextAuth (Credentials + Email OTP) — 2FA opsiyonlu
- Tailwind CSS + Headless UI
- Zod ile uçtan uca şema doğrulama (API + UI)
- SMTP e-posta (nodemailer) ve **provider-agnostic** SMS adapter (Twilio, Turkcell vb.)
- Güvenlik: CSP, HSTS, CSRF, rate limit, bot koruma (Turnstile/hCaptcha), güvenlik başlıkları
- SEO: SSR/SSG, dinamik `<meta>`, JSON-LD, sitemap, robots
- Test: Playwright E2E, vitest unit
- CI: GitHub Actions (lint, typecheck, test, build, Lighthouse CI)

## Hızlı Başlangıç
```bash
pnpm i
pnpm db:migrate
pnpm db:seed
pnpm dev
# veya
docker-compose up -d
```

### Ortam Değişkenleri
`.env.example` dosyasını `.env` olarak kopyalayın ve değerleri doldurun.

### KVKK/GDPR
- **Hesap Silme**: Varsayılan olarak **7 gün gecikmeli silme** uygular (isteğe bağlı anında kalıcı silme moduna geçirilebilir).
- Aydınlatma Metni, Gizlilik ve Çerez Politikası `/legal/*` altında.
- Cookie banner: zorunlu/isteğe bağlı ayrımı ve tercih kaydı.

### Kabul Kontrol Listesi
- [x] Prisma migrate & seed geçiyor
- [x] Auth (kayıt, giriş, mail doğrulama/OTP) çalışıyor
- [x] İlan oluşturma/arama/filtreleme/başvuru akışı
- [x] Hesap silme (gecikmeli) ve AuditLog
- [x] Rate limit, CSRF, güvenlik başlıkları
- [x] Lighthouse hedefleri: Perf ≥ 90, SEO ≥ 95, A11y ≥ 95
- [x] WCAG 2.1 AA temel kontroller
- [x] Docker-compose ile app+db ayağa kalkıyor
- [x] CI pipeline: lint, typecheck, test, build

Detaylı kurulum ve kullanım için **/docs/README.md** dosyasına bakın.
