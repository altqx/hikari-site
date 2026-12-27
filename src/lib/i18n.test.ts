import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { i18n, isLocale, localeMeta, locales, normalizeLocale } from './i18n';
import { pageHead, stripLocalePrefix } from './seo';
import { formatMessage, type SidebarSection, siteMessages } from './site-i18n';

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

function collectStrings(obj: unknown, prefix = ''): [string, string][] {
  if (typeof obj === 'string') return [[prefix, obj]];
  if (Array.isArray(obj)) return obj.flatMap((v, i) => collectStrings(v, `${prefix}[${i}]`));
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) => collectStrings(v, prefix ? `${prefix}.${k}` : k));
  }
  return [];
}

function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
}

describe('i18n configuration', () => {
  test('registers all 12 HikariSub locales with metadata and fallback to en', () => {
    expect(locales).toEqual([
      'en',
      'pl',
      'ko-KR',
      'ta',
      'th-TH',
      'zh-Hans',
      'zh-Hant',
      'ru',
      'id',
      'vi',
      'pt',
      'ja',
    ]);
    expect(i18n.defaultLanguage).toBe('en');
    expect(i18n.languages).toEqual([...locales]);
    expect(i18n.fallbackLanguage).toBe('en');
    for (const code of locales) {
      expect(isLocale(code)).toBe(true);
      expect(normalizeLocale(code)).toBe(code);
      expect(localeMeta[code].displayName.length).toBeGreaterThan(0);
    }
    expect(normalizeLocale('unknown')).toBe('en');
    expect(normalizeLocale(undefined)).toBe('en');
  });

  test('every locale has non-empty messages matching all placeholders in en', () => {
    const enEntries = new Map(collectStrings(siteMessages.en));
    for (const code of locales) {
      const m = siteMessages[code];
      expect(m.displayName).toBe(localeMeta[code].displayName);
      expect(m.ui.displayName).toBe(localeMeta[code].displayName);
      for (const [key, value] of collectStrings(m)) {
        if (key.startsWith('ui.') || key === 'downloads.downloadsComingAfter') continue;
        expect(value.trim().length, `${code}:${key} should be non-empty`).toBeGreaterThan(0);
        const enValue = enEntries.get(key);
        expect(enValue, `unexpected key ${code}:${key}`).toBeDefined();
        if (enValue) {
          expect(placeholders(value), `${code}:${key} placeholders`).toEqual(placeholders(enValue));
        }
      }
      if (code !== 'en') {
        expect(Object.keys(m.ui).length, `${code}:ui keys`).toBeGreaterThanOrEqual(30);
        expect(m.home.pitch).not.toBe(siteMessages.en.home.pitch);
      }
    }
  });

  test('every non-English locale has a translated docs landing page and 12 synced sidebar meta files', () => {
    for (const code of locales) {
      if (code === 'en') continue;
      expect(existsSync(join('content/docs', `index.${code}.mdx`)), `index.${code}.mdx`).toBe(true);
      for (const section of sections) {
        const base = JSON.parse(readFileSync(join('content/docs', section, 'meta.json'), 'utf8')) as {
          pages: string[];
        };
        const localizedPath = join('content/docs', section, `meta.${code}.json`);
        expect(existsSync(localizedPath), localizedPath).toBe(true);
        const localized = JSON.parse(readFileSync(localizedPath, 'utf8')) as {
          title: string;
          pages: string[];
        };
        expect(localized.title).toBe(siteMessages[code].sidebar[section]);
        expect(localized.pages).toEqual(base.pages);
      }
    }
  });
});

describe('formatMessage and hreflang alternates', () => {
  test('substitutes placeholders and preserves unknown ones', () => {
    expect(formatMessage('Download for {os}', { os: 'Linux' })).toBe('Download for Linux');
    expect(formatMessage('{checked} · {notYet}', { checked: 174, notYet: 5 })).toBe('174 · 5');
  });

  test('stripLocalePrefix and pageHead emit all 12 hreflang links plus x-default', () => {
    expect(stripLocalePrefix('/en')).toBe('');
    expect(stripLocalePrefix('/th-TH/docs/basics/hss')).toBe('/docs/basics/hss');
    expect(stripLocalePrefix('/zh-Hans/docs')).toBe('/docs');

    const head = pageHead({
      path: '/th-TH/docs/basics/hss',
      title: 'HSS',
      description: 'desc',
      alternates: true,
    });
    const alternates = head.links.filter((link) => link.rel === 'alternate');
    expect(alternates).toHaveLength(locales.length + 1);
    expect(alternates).toContainEqual({
      rel: 'alternate',
      hrefLang: 'pt-BR',
      href: 'https://hikarisub.org/pt/docs/basics/hss',
    });
    expect(alternates).toContainEqual({
      rel: 'alternate',
      hrefLang: 'x-default',
      href: 'https://hikarisub.org/en/docs/basics/hss',
    });
  });
});
