import { readFileSync, writeFileSync } from 'node:fs';

const file = 'README.md';
let markdown = readFileSync(file, 'utf8');
for (const [marker, slug] of markdown.matchAll(/<!-- post:([a-z0-9-]+) -->/g)) {
  const url = 'https://ramitvishwakarma.in/blog/' + slug;
  try {
    const response = await fetch(url, {signal: AbortSignal.timeout(12000)});
    const target = new URL(response.url);
    if (response.status !== 200 || target.protocol !== 'https:' ||
        !['www.ramitvishwakarma.in','ramitvishwakarma.in'].includes(target.hostname) ||
        target.pathname.replace(/\/$/, '') !== '/blog/' + slug) continue;
    // Some hosts serve a fallback page with a 200 status.
    const html = await response.text();
    if (/<article\b/i.test(html) && !/<title[^>]*>[^<]*(404|not found)/i.test(html)) {
      markdown = markdown.replace(marker, '[Read the full post ↗](' + url + ')\n');
    }
  } catch (error) {
    console.warn('Could not check', slug, error.message);
  }
}
writeFileSync(file, markdown);
