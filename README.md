# Frontend Joe · Pattern Lab

**Canlı:** [https://next.keremozkar.com](https://next.keremozkar.com) · Cloudflare Pages (`main` push → otomatik deploy)

Instagram [@frontendjoe](https://www.instagram.com/frontendjoe) + yüksek yıldızlı UI kit’lerini tek yerde toplar:

- **React Bits** — 171 bileşen, 4 grup (Text Animations · Animations · Components · Backgrounds)
  - React gallery: `/kits/`
  - Next gallery: `/kits-next/`
- **Premium Logins** — Joe + Code & Craft (LP1–10) 20 auth referansı (`/premium-logins/`)
- **Code & Craft · Navbars** — Spotlight, GooeyNav ve NB3–7 (`/craft-navs/`)
- ★ **Favoriler** (localStorage)
- Canlı önizleme + **Copy kod** / **Copy uyarla prompt**
- Arama: **tüm katalogda** (ör. `login`)
- Cursor **MD skill**
- **Skills kataloğu** — ~179 premium yetenek (güvenlik → UI/UX → renk → beyin fırtınası → SEO/GEO/AEO → backend → marketing). Tekrar arama yok.

> Instagram scrape yok. Kaynaklar GitHub’dan yerelleştirildi.

## Skills kataloğu (Cursor)

Yerel havuz — web’de skill aramaya gerek yok:

| Dosya | Ne işe yarar |
| --- | --- |
| [`.cursor/skills/CATALOG.md`](.cursor/skills/CATALOG.md) | A–Z kalıcı katalog |
| [`.cursor/skills/AGENT-PROMPT.md`](.cursor/skills/AGENT-PROMPT.md) | Diğer agent’lara yapıştır |
| [`.cursor/skills/skills-router/SKILL.md`](.cursor/skills/skills-router/SKILL.md) | Intent → skill |
| `.cursor/skills/*/SKILL.md` | Skill’ler |
| `.agents/skills/` | Claude/Codex aynası |
| [`AGENTS.md`](AGENTS.md) | Agent giriş |

Örnek: renk → `color-system` · brainstorm → `brainstorming` · güvenlik → `threat-modeling` · UI → `frontend-design` · GEO → `geo-optimization` · skill yaz → `skill-author`

## Bilgisayarına al

1. Cursor’da **Create repo** ile gerçek bir GitHub/GitLab reposu oluştur.
2. Sonra kendi makinenizde:

```bash
git clone <repo-url>
cd <repo-klasoru>
docker compose up --build -d
# veya:
npm install && npm run build:kits && npm run build:next && npm run dev
```

Aç: http://127.0.0.1:43127

## Çalıştır

### Docker (önerilen)

```bash
docker compose up --build -d
```

Aç: [http://127.0.0.1:43127](http://127.0.0.1:43127)

### Lokal (Vite)

```bash
npm install
npm run build:kits   # React Bits
npm run build:next   # Next Bits static export
npm run dev
```

Port: **43127**

## Ne için?

Beğendiğin micro-interaction’ı **örnek alıp kendi markana uydurmak** için. Birebir dump değil.

1. Soldan demo seç → canlı önizleme
2. **Copy uyarla prompt** → Cursor’a yapıştır
3. Skill: `public/skills/frontendjoe-patterns/SKILL.md`
