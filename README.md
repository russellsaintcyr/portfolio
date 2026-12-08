This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

Template design generated with [Google Stitch](https://stitch.withgoogle.com/).

Use Node.js 24.13.0 for local development and CI. With nvm, run `nvm install` and `nvm use` from the repository root, then `npm ci`.

Styling provided by [Tailwind CSS](https://tailwindcss.com/)

The site requires a server-capable Next.js host (such as Vercel) for live Redis content and editing APIs. GitHub Actions validates the unit tests and production build; it does not deploy to GitHub Pages.

To reproduce CI locally, run `npm ci && npx --no-install vitest run && npm run build`. Static export (`EXPORT_MODE=true`) is not supported by the server-backed routes.

The 2025 and 2026 Top 40 pages load their numbered track listings from each year's `tracks.json`. The [2025 listing](app/data/top40/2025/tracks.json) follows the [Apple Music playlist](https://music.apple.com/ca/playlist/my-top-40-2025/pl.u-76oNl23sW9ozJWK) order; artwork, track links, albums, release years, and genres come from Apple's public playlist and iTunes catalog metadata. Languages were checked against Apple song-page excerpts and [LRCLIB](https://lrclib.net/), with English for Toronto's "Delirious" confirmed by the playlist owner. Multilingual tracks list both languages; wordless tracks are categorized as Instrumental. Catalog release years describe the listed recordings and may differ from the separately maintained stats.

[Google Analytics](https://developers.google.com/analytics) for tracking website traffic and [Microsoft Clarity](https://clarity.microsoft.com/) for session recordings and heatmaps.