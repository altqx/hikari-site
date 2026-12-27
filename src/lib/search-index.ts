import type { StructuredData } from 'fumadocs-core/mdx-plugins';
import { createSearchAPI } from 'fumadocs-core/search/server';
import { referenceSearchRows } from '@/lib/docs-export';
import { docsExport } from '@/lib/docs-export-data';
import { type Locale, normalizeLocale } from '@/lib/i18n';
import { source } from '@/lib/source';

type Page = ReturnType<typeof source.getPages>[number];

const references: Record<string, 'hotkeys' | 'settings'> = {
  'reference/hotkeys': 'hotkeys',
  'reference/settings': 'settings',
};

async function buildPageIndex(page: Page) {
  let structuredData: StructuredData = await page.data.structuredData();
  const reference = references[page.slugs.join('/')];
  if (reference) {
    const ids = new Map(structuredData.headings.map((heading) => [heading.content, heading.id]));
    const rows = referenceSearchRows(docsExport, reference).map((row) => ({
      heading: ids.get(row.section),
      content: row.content,
    }));
    // A new object: the loaded one is the compiled page's own.
    structuredData = { ...structuredData, contents: [...structuredData.contents, ...rows] };
  }
  return {
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    id: page.url,
    structuredData,
  };
}

const servers = new Map<Locale, ReturnType<typeof createSearchAPI>>();

/** Per-locale static search server so each locale stays well under Cloudflare's 25 MiB asset cap. */
export function searchServerFor(lang?: string) {
  const locale = normalizeLocale(lang);
  let server = servers.get(locale);
  if (!server) {
    server = createSearchAPI('advanced', {
      indexes: () => Promise.all(source.getPages(locale).map(buildPageIndex)),
    });
    servers.set(locale, server);
  }
  return server;
}
