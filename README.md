# pentroncomputers.com

Website for **Pentron Computers**, Tirur (Kayalmadathil Arcade, Tanur Road, Naduvilangadi, Tirur 676107).
Built with [Astro](https://astro.build). The build is plain static files: HTML with inlined CSS, one font, a few
images, and about 1 KB of JavaScript for scroll fade-ins. Any web server can host it.

## Local development

Requires Node.js 20+ (Node 24 recommended).

```sh
npm install
npm run dev       # dev server with live reload → http://localhost:4321
npm run build     # production build → dist/
npm run preview   # serve the built dist/ → http://localhost:4321
```

## Editing content

| What                                                 | Where                                         |
| ---------------------------------------------------- | --------------------------------------------- |
| Phones, WhatsApp, emails, address, map, hours, GA id | `src/site.ts`                                 |
| Sales and service lists                              | `src/site.ts` (`sales`, `services`)           |
| Page sections and copy                               | `src/pages/index.astro`                       |
| Header / footer                                      | `src/components/Header.astro`, `Footer.astro` |
| Icons                                                | `src/components/Icon.astro`                   |
| Colours, typography, animation                       | `src/styles/global.css`                       |
| Logo / mark                                          | `public/logo.webp` (sources in `src/assets/`) |
| Favicons, social preview                             | `public/*.png`, `public/og.png`               |

Fields in `src/site.ts` that are left empty are hidden: `hours`, `whatsapp`, `gaId`.

## Deployment with Docker

A two-stage build: Node builds the site, then **nginx** serves it with gzip, cache headers and the 404 page.

```sh
docker compose up -d --build     # → http://<server>:8080
```

To change the host port, edit the left side of `ports` in `docker-compose.yml` (e.g. `"80:80"`, or
`"127.0.0.1:8080:80"` when a reverse proxy on the server already handles the domain).

## Deployment without Docker

```sh
npm ci && npm run build
```

Upload the **contents** of `dist/` to the web root (`public_html/` on cPanel). For nginx, `nginx.conf` holds the
same rules the Docker image uses. Cloudflare Pages, Netlify and Vercel also work: build command `npm run build`,
output directory `dist`.

## GitHub Pages

In the repository's **Settings → Pages**, set the publishing source to **GitHub Actions**.
The **Deploy to GitHub Pages** workflow builds and publishes on pushes to `main`. You can
also run it manually from the **Actions** tab. The workflow builds for the URL in Pages settings,
including the repository path for the default GitHub Pages URL.

For a Hostinger-managed domain, add the hostname as the custom domain in **Settings → Pages**.
For `www.pentroncomputers.com`, set Hostinger's `www` CNAME to
`techmagetechnologysolutions.github.io`. To make the apex domain redirect to `www`, point its
`@` A records to [GitHub Pages' addresses](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain).
After the DNS check passes, enable **Enforce HTTPS** and run the workflow again.

## Updating

| Setup          | Command                                                    |
| -------------- | ---------------------------------------------------------- |
| Docker         | `git pull && docker compose up -d --build`                 |
| Shared hosting | `npm run build`, then re-upload the contents of `dist/`    |
| Static host    | `git push` to `main`                                       |
