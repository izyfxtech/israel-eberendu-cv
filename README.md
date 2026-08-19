# CV — Israel Eberendu

Personal CV site with a matching printable/downloadable `/cv` page. All content lives in one
file, `src/data/cv.ts` — edit that and every section on the site and the print view updates.

## Development

Requires Node.js.

```sh
npm install
npm run dev
```

## Other commands

```sh
npm run build     # production build
npm run preview   # preview the production build locally
npm run format     # prettier --write
```

## Built with

- Vite
- TypeScript
- React
- wouter (routing)
- Tailwind CSS

Builds to a static bundle in `dist/` — deployable to any static host
(Cloudflare Pages, Netlify, Vercel, GitHub Pages, etc). There is no
server-side rendering or server functions; everything runs client-side.
