import type { APIRoute } from 'astro';

import { AIRTAG_PAGE, AUTO_LOCK_GUIDE, NEAR_LOCK_PAGE } from '../lib/links';

// Hand-written rather than generated: the list is short, and /thanks must stay out because it
// shows a buyer's licence key and is noindex.
// The trailing slashes match what each page gives as its canonical, so the two agree.
const pages = [
  '',
  'how-to-lock-your-mac/',
  AUTO_LOCK_GUIDE,
  AIRTAG_PAGE,
  NEAR_LOCK_PAGE,
  'privacy/',
  'terms/',
  'lost-key/',
];

export const GET: APIRoute = ({ site }) => {
  const urls = pages
    .map((page) => `  <url><loc>${new URL(page, site)}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } },
  );
};
