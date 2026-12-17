import type { NextConfig } from 'next';
import { writeFileSync } from 'node:fs';
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants';
import { projects } from './content/projects';
import { origin } from './content/site';

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 400, 480, 560, 640, 750, 828, 960, 1080, 1200, 1440, 1800],
  },
};

export default function nextConfig(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) {
    const paths = ['/', ...projects.map(({ slug }) => `/projects/${encodeURIComponent(slug)}`)];
    const urls = paths.map(path => `<url><loc>${new URL(path, origin).href}</loc></url>`);
    writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>\n`);
    writeFileSync('public/robots.txt', `User-Agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', origin).href}\n`);
  }
  return config;
}
