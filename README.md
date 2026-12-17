# Maxwell Igbokwe — portfolio

Next.js, React, strict TypeScript and Tailwind CSS. Pages are rendered to static HTML at build time. No database, wallet, analytics service or credentials are required.

## Local development

Use Node.js 24 LTS and npm. Install with `npm ci`, run `npm run dev` and open http://localhost:3000.

## Content

- `content/profile.ts`: identity, work history, contact and secondary repositories. Omit `email`, `linkedin`, `x` or `cv` to hide the associated actions. To enable the CV, put the PDF in `public/` and add `cv: '/Maxwell-Igbokwe.pdf'` to `contact`. Use a full profile URL for `x`.
- `content/skills.ts`: skill groups and icon filenames in `public/icons/`.
- `content/projects.ts`: project order, gallery order and captions. Each project has its own typed file in `content/`. Keep slugs stable. The first screenshot and first four tools appear on the home page. Keep measurements scoped to the linked evidence.
- `public/work/`: WebP captures at 1800 × 1125. Capture the deployed UI after data loads. AutoStack combines original Telegram, Mini App and Tangem captures from the [repository](https://github.com/0xMigzy/autostackbot); Oracle Lab includes the Sepolia transaction on Blockscout. Do not substitute sample financial results. Update corresponding 1200 × 630 PNG share images in `public/social/` when titles or screenshots change.
- `styles/globals.css`: colour tokens, typography, layout and responsive styles. The header switch stores the preference in `localStorage`; the initial theme is dark.
- `fonts/`: the self-hosted Latin subset of Geist Sans and its licence. Extend the subset before publishing text in other scripts.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright starts the production server on port 3190 and checks navigation, keyboard controls, narrow screens, theme persistence, 404 recovery and automated WCAG rules with axe. Set `BROWSER_CHANNEL=chrome` to use installed Chrome instead of downloading Chromium. Also review the pages manually at phone and desktop widths, in both themes, before release.

Measure performance against `npm start`, not the development server. The Pages Router builds use `unstable_runtimeJS: false` to skip React hydration in production. Navigation and gallery interactions run as small browser modules. Retest these controls and script delivery when upgrading Next.js.

## Deploy

Import the repository into Vercel with its Next.js preset, or run `npm run build` followed by `npm start` on a Node.js host. Set `SITE_URL` to the public HTTPS origin before building for correct canonical URLs, social images, sitemap and robots.txt. It defaults to the production project URL on Vercel and `http://localhost:3000` locally. Rebuild when content or the public URL changes. Verify `/sitemap.xml`, `/robots.txt` and the share previews on the deployed host.

Brand assets: [Pudgy Penguins via CoinGecko](https://assets.coingecko.com/coins/images/52622/large/PUDGY_PENGUINS_PENGU_PFP.png), [Simple Icons](https://simpleicons.org/) and [Cryptocurrency Icons](https://github.com/spothq/cryptocurrency-icons). Product names and marks belong to their respective owners.
