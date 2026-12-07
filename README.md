# Company website (Astro + Keystatic)

Greek at `/`, English at `/en/`. News is managed through Keystatic.

## Start

Requires Node.js 20+.

```
npm install
npm run dev        # site:   http://localhost:4321
                   # admin:  http://localhost:4321/keystatic
npm run build      # static site in dist/ (upload anywhere)
npm run preview    # test the built site
```

## Where things are

| What                         | File                                |
|------------------------------|-------------------------------------|
| Colours, fonts               | `src/styles/global.css` (`@theme`)  |
| Menu/button texts (EL/EN)    | `src/i18n/ui.ts`                    |
| Company details, hero slides, services, stats | `src/data/site.ts` |
| Home page layout             | `src/views/Home.astro`              |
| Header / footer              | `src/components/`                   |
| Company, Careers, Privacy... | `src/pages/*.astro`, `src/pages/en/*.astro` |
| News articles                | `src/content/news/el/`, `src/content/news/en/` (edit via /keystatic) |
| Article images               | `src/assets/news/`                  |
| Site images (optimized)      | `src/assets/site/`                  |
| PDFs, downloads              | `public/files/` → link as `/files/name.pdf` |
| Old-URL redirects            | `public/_redirects`                 |

Pages in both languages share one view in `src/views/`; the files in
`src/pages/` only pick the language.

## Posting an article

1. `npm run dev`, open http://localhost:4321/keystatic
2. Choose **Νέα (Ελληνικά)** or **News (English)** → **Add**
3. Fill in title, URL slug (Latin characters), date, summary, cover image, text → **Create**
4. `npm run build` and upload `dist/` (or commit, once hosting builds from Git)

## Before launch

- [ ] Replace placeholder texts, company details, colours and images
- [ ] `site:` in `astro.config.mjs` → real domain
- [ ] Contact form: create a free key at web3forms.com, paste in `src/views/Contact.astro`
- [ ] Privacy / Cookie policy texts, cookie banner if analytics are added
- [ ] Redirects from old URLs in `public/_redirects`
- [ ] Hosting + domain; for colleagues to post online, switch Keystatic
      `storage` to `github` and use a host that builds from Git
