import { localeMeta, locales } from './i18n';
import { appName, siteUrl } from './shared';

export const siteDescription =
  'Subtitle editor for Windows and Linux. Edits ASS, SRT and .hss with frame-accurate video, visual typesetting tools, karaoke and automation.';

// public/og-image.jpg: the top of the homepage hero (dark), Sprite Fright with the Commons en track, and its credit
// drawn in: "Sprite Fright, © Blender Foundation · Subtitles: Wikimedia Commons TimedText contributors, CC BY-SA 4.0"
// (CX7, altqx/hikari#810).
export const siteImage = {
  url: `${siteUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: 'HikariSub in the Editing layout on a Sprite Fright frame: the video, the Audio panel, the Line editor and the Grid',
};

export function canonicalUrl(path: string): string {
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return `${siteUrl}${trimmed === '/' ? '' : trimmed}`;
}

/** Strips the leading `/<locale>` prefix to get the locale-neutral path suffix ('' or '/docs/...'). */
export function stripLocalePrefix(path: string): string | undefined {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  for (const code of locales) {
    if (clean === `/${code}`) return '';
    if (clean.startsWith(`/${code}/`)) return clean.slice(code.length + 1);
  }
  return undefined;
}

// The canonical link, hreflang alternates for localized routes, and Open Graph tags.
export function pageHead({
  path,
  title,
  description,
  alternates = false,
}: {
  path: string;
  title: string;
  description?: string;
  alternates?: boolean;
}) {
  const url = canonicalUrl(path);
  const suffix = alternates ? stripLocalePrefix(path) : undefined;
  const alternateLinks =
    suffix !== undefined
      ? [
          ...locales.map((code) => ({
            rel: 'alternate',
            hrefLang: localeMeta[code].hreflang,
            href: canonicalUrl(`/${code}${suffix}`),
          })),
          {
            rel: 'alternate',
            hrefLang: 'x-default',
            href: canonicalUrl(`/en${suffix}`),
          },
        ]
      : [];

  return {
    meta: [
      { title },
      ...(description ? [{ name: 'description', content: description }] : []),
      { property: 'og:title', content: title },
      ...(description ? [{ property: 'og:description', content: description }] : []),
      { property: 'og:url', content: url },
    ],
    links: [{ rel: 'canonical', href: url }, ...alternateLinks],
  };
}

export const siteHeadMeta = [
  { property: 'og:site_name', content: appName },
  { property: 'og:type', content: 'website' },
  { property: 'og:image', content: siteImage.url },
  { property: 'og:image:width', content: String(siteImage.width) },
  { property: 'og:image:height', content: String(siteImage.height) },
  { property: 'og:image:alt', content: siteImage.alt },
  { name: 'twitter:card', content: 'summary_large_image' },
];

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function sitemapXml(paths: string[]): string {
  const urls = [...new Set(paths.map(canonicalUrl))].sort();
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
}

// Builds with drafts are previews, which stay out of search engines.
export function robotsTxt(preview: boolean): string {
  return preview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}
