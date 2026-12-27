// Syncs localized sidebar meta.<lang>.json files from each section's meta.json and
// src/lib/site-i18n/<lang>.ts sidebar section titles.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { locales } from '../src/lib/i18n';
import { type SidebarSection, siteMessages } from '../src/lib/site-i18n';

const sections: SidebarSection[] = [
  'get-started',
  'basics',
  'typesetting',
  'karaoke',
  'translation',
  'checking',
  'automation',
  'plugins',
  'ai',
  'customize',
  'reference',
  'help',
];

let written = 0;
for (const section of sections) {
  const dir = join('content/docs', section);
  const base = JSON.parse(await readFile(join(dir, 'meta.json'), 'utf8')) as {
    title: string;
    defaultOpen?: boolean;
    pages: string[];
  };
  for (const locale of locales) {
    if (locale === 'en') continue;
    const localized = {
      ...base,
      title: siteMessages[locale].sidebar[section],
    };
    await writeFile(join(dir, `meta.${locale}.json`), `${JSON.stringify(localized, null, 2)}\n`);
    written++;
  }
}

console.log(`sync-sidebar-meta: wrote ${written} localized meta files across ${sections.length} sections.`);
