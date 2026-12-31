# COZY GUUI · Directions (찾아오는 길)

Guest-facing static site with three vertical route videos (Incheon Airport Terminal 1 → COZY GUUI, Incheon Airport Terminal 2 → COZY GUUI, Guui Station Line 2 → COZY GUUI).
No build step, no login, no ads, no cookies, no analytics. All paths are relative, so the folder can be uploaded as-is to GitHub Pages, Cloudflare Pages, or any static host — at the domain root or in a subfolder.

## Structure

```
cozy-guui-directions/
├── index.html        # Hub: "How to Get Here" with 3 cards + link to the full guest guide
├── t1/index.html     # From Incheon Airport Terminal 1  (95.8 s video)
├── t2/index.html     # From Incheon Airport Terminal 2  (136.3 s video)
├── guui/index.html   # From Guui Station, Line 2       (172.8 s video)
├── assets/
│   ├── style.css     # Ivory / charcoal / olive palette matching the COZY GUUI guest guide
│   └── i18n.js       # EN / 中文 / 日本語 / 한국어 switch + browser-language detection
├── videos/
│   ├── t1.mp4 (19.67 MB, 95.8 s)   t1.jpg   (720×1280 poster)
│   ├── t2.mp4 (19.53 MB, 136.3 s)  t2.jpg   (720×1280 poster)
│   └── guui.mp4 (19.61 MB, 172.8 s) guui.jpg (720×1280 poster)
├── .nojekyll         # Tells GitHub Pages to serve the folder untouched
└── README.md
```

## Video specs

| File | Content | Duration | Size | Video | Audio |
|---|---|---|---|---|---|
| `videos/t1.mp4` | Incheon Airport **T1** → COZY GUUI (Area B → Exit 4 → airport bus → Gangbyeon Station → on foot) | 95.8 s | 19.67 MB | H.264 High, 720×1280, 30 fps, yuv420p, ~1.54 Mbps, faststart | AAC-LC 96 kbps, 48 kHz stereo |
| `videos/t2.mp4` | Incheon Airport **T2** → COZY GUUI (B1 Platform 19 → Bus 6705A → Gangbyeon Station → transfer to Gwangjin 03/04 → on foot) | 136.3 s | 19.53 MB | H.264 High, 720×1280, 30 fps, yuv420p, ~1.04 Mbps, faststart | AAC-LC 96 kbps, 48 kHz stereo |
| `videos/guui.mp4` | Guui Station (Line 2) → COZY GUUI (Exit 1 → straight → right at end of passageway → straight → left into alley) | 172.8 s | 19.61 MB | H.264 High, 720×1280, 30 fps, yuv420p, ~0.80 Mbps, faststart | AAC-LC 96 kbps, 48 kHz stereo |

All three are under 20 MB, so they pass both the Cloudflare Pages 25 MB per-file limit and the GitHub Pages size limits.
Posters were captured from the title card of each video (t1/t2 at 3.0 s, guui at 2.0 s).

## Languages

- Default language is English; on first visit the page picks 한국어 / 中文 / 日本語 from the browser's language list, otherwise English.
- The visitor's choice is remembered in `localStorage` (`cozyguui-directions-lang`).
- English text is written directly in the HTML, so the pages still read correctly without JavaScript.

## Deploy

### Cloudflare Pages (direct upload)
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets** (Direct Upload).
2. Project name e.g. `cozy-guui-directions`; drag the whole `cozy-guui-directions` folder (or select it) and deploy.
3. Done — URLs: `/`, `/t1/`, `/t2/`, `/guui/`.

CLI alternative:
```bash
npx wrangler pages deploy cozy-guui-directions --project-name cozy-guui-directions
```

### GitHub Pages
1. Put the contents of this folder at the root of a repository and push to `main`.
2. Repository → **Settings** → **Pages** → Source: **Deploy from a branch**, Branch: `main` / `/ (root)` → Save.
3. URLs become `https://<user>.github.io/<repo>/`, `…/t1/`, `…/t2/`, `…/guui/` (relative links work at both root and project paths).

## Privacy / safety

- No door code, room number, building address or host contact details appear anywhere in this folder.
- Only public transit information shown in the videos (exits, bus numbers, platforms, stations) is included.
- No external scripts, fonts or trackers are loaded; the only outbound link is the existing COZY GUUI guest guide.
