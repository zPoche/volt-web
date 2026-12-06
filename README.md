# volt-web

Öffentliche Produkt-Website für **Volt** — Designsprache am ERP angelehnt, aktuell **Field Terminal** (warmes Graphit, knappes Teal).

## Design

Markenfarbe bleibt am ERP ausgerichtet (Primary Teal). Die Marketing-Site nutzt Space Grotesk + IBM Plex Mono und harte Flächen — bewusst **kein** Glass-/Bloom-Look.

| Token | Wert |
| --- | --- |
| Font | Space Grotesk (Sans) · IBM Plex Mono |
| Primary | `#2dd4bf` (`45 212 191`) |
| Background | Graphit `#121413` (`18 20 19`) |
| Card / Panel | `#1c201e` · Klassen `.volt-panel` / `.volt-panel-inset` |
| Accent | Brass `--brass` · Linien `.volt-ruled` / `.volt-live-line` |
| Logo | Lucide `Zap` + „Volt“ |
| Typo | `.text-display` / `.text-section` + `.text-highlight` / `.eyebrow` |
| Radius | `0.5rem` (`rounded-xl`) |
| Product mock | `ProductVisual` (Hero und Demo-Band, dark) |

Source of truth: [`src/index.css`](src/index.css).

## Stack

- React 19, Vite, TypeScript, Tailwind 4, Lucide, Motion
- `pnpm`

## Seiten / Sektionen

In [`src/components/Sections.tsx`](src/components/Sections.tsx): `#produkt`, `#ergebnis`, `#module`, `#mehr`, `#ablauf`, `#betrieb`, `#demo-band`, `#kontakt`, `#impressum`. Statische Datenschutz-Seite unter `public/datenschutz/`.

## Entwicklung

```sh
pnpm install
pnpm dev
```

```sh
pnpm lint
pnpm build
pnpm preview
# Alias: pnpm start → preview
pnpm pack:dist
pnpm plesk:deploy
```

## Deploy auf Plesk

**Wichtig:** Nicht das Git-Repo hochladen. Browser können `.tsx` nicht ausführen.
Nur der **Build** (`dist/`) gehört nach `httpdocs`.

Hosting: Netcup / Plesk. Cloudflare ist für volt-erp.de DNS-only (kein Site-Deploy über Cloudflare).

### Schnell (empfohlen)

**Option A — fertiges ZIP (ohne Build auf dem Server):**

```sh
pnpm pack:dist
```

Erzeugt `volt-web-dist.zip`. In Plesk nach `httpdocs` hochladen und **entpacken**.
Alte Dateien vorher leeren (`src/`, `package.json`, `node_modules/` weg).

Nach jedem Push auf `main` baut GitHub Actions ebenfalls `volt-web-dist.zip` als Artifact.

**Option B — Plesk Git, nur pullen (empfohlen):**

`dist/` liegt im Repo; CI aktualisiert ihn bei Push auf `main`. Siehe **[PLESK.md](./PLESK.md)**.

Am einfachsten in Plesk:

1. Document Root → **`httpdocs/dist`**
2. Git Auto-Deploy auf `main` — **keine** Build-Zusatzaktion nötig

Fertig: pullen = live.

### Manuell

```sh
pnpm install
pnpm build
```

Inhalt von `dist/` nach `httpdocs` kopieren:

- `index.html` (muss `./assets/index-….js` referenzieren — **nicht** `/src/main.tsx`)
- Ordner `assets/`
- `.htaccess`, `favicon.svg`, …

### Check im Browser (DevTools → Netzwerk)

| Gut | Falsch (aktueller Fehler) |
| --- | --- |
| `./assets/index-xxxxx.js` lädt mit 200 | `/src/main.tsx` → MIME-Fehler, Seite weiß |

### Typische Fehler

| Symptom | Ursache |
| --- | --- |
| Splash weg, dann weiß | Repo-Root deployed statt `dist/` |
| Ladeanimation bleibt ewig | Alte Version / JS 404 |
| 404 auf Assets | `assets/`-Ordner fehlt auf dem Server |

## Hinweis

Marketing-Site — getrennt vom ERP-Monorepo. Keine Secrets, kein Backend.
