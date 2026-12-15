# ARTEFINO | THALTEJ — Deployment & Operations Guide

The site compiles into a **100% static, pre-rendered bundle** in `dist/`. Node.js is needed only to
develop and build; production needs no Node.js, database or server-side code.

## 1. Build

```bash
npm ci --include=dev     # install locked dependencies
npm run lint             # static analysis (expects 0 warnings / 0 errors)
npm run build            # client bundle + SSR pre-render of every route into dist/
npm run preview          # local preview (note: Vite preview serves index.html for /about without a
                         # trailing slash; real hosts below serve /about/index.html correctly)
```

Build-time settings (copy `.env.example` to `.env`):

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Public origin for canonical tags, `sitemap.xml` and `robots.txt` (default `https://artefino.xyz`). |
| `VITE_LEAD_ENDPOINT` | Optional. Form endpoint (Formspree, Getform, Basin, Web3Forms, Google Apps Script) that receives every site-visit and brochure enquiry as JSON. Without it, enquiries are stored on the visitor's device and sent via WhatsApp only. |
| `VITE_LEAD_ACCESS_KEY` | Optional. Access key for services that need one (e.g. Web3Forms). |

What `dist/` contains:

- `index.html`, `404.html` and one pre-rendered `<route>/index.html` per page (15 routes)
- `assets/` — content-hashed JS/CSS. `hls-vendor` loads only when a film is played and
  `three-vendor` only when the **3D Globe** tab is opened
- `images/`, `videos/` (MP4 + HLS), `brochure/artefino-thaltej-brochure.pdf`
- `sitemap.xml` and `robots.txt` (generated with absolute URLs), `.htaccess`

## 2. Linux VPS (Nginx)

1. Copy [`deploy/nginx/artefino.conf`](../deploy/nginx/artefino.conf) to `/etc/nginx/sites-available/artefino`,
   symlink it into `sites-enabled/`, and issue certificates with Certbot for `artefino.xyz` and `www.artefino.xyz`.
2. Deploy with an atomic release swap so visitors never see half-uploaded files:

```bash
npm ci --include=dev && npm run lint && npm run build

RELEASE_DIR="/var/www/artefino/releases/$(date +%Y%m%d%H%M%S)"
ssh user@your-server "mkdir -p $RELEASE_DIR"
rsync -avz --delete dist/ user@your-server:"$RELEASE_DIR/"
ssh user@your-server "chmod -R a+rX $RELEASE_DIR && ln -sfn $RELEASE_DIR /var/www/artefino/current && sudo nginx -t && sudo systemctl reload nginx"
```

## 3. Hostinger / Apache shared hosting

1. `npm run lint && npm run build`
2. Upload **all contents of `dist/`** (including the hidden `.htaccess`) into `public_html/`.
3. Permissions: `755` for folders, `644` for files.

## 4. Vercel

`vercel.json` sets `npm run build`, `dist/` output, clean URLs and cache/security headers.
Unknown URLs fall through to the branded `404.html` with a real 404 status.

```bash
npx vercel --prod
```

## 5. Post-deploy checklist

- [ ] `https://artefino.xyz/about` loads directly (not only via in-site navigation)
- [ ] `https://artefino.xyz/some-missing-page` shows the branded 404 page with HTTP 404
- [ ] Films play on iPhone (native HLS) and Chrome/Android (hls.js, loaded on demand)
- [ ] Brochure PDF downloads; WhatsApp, call and email links open correctly
- [ ] Submit `sitemap.xml` in Google Search Console
