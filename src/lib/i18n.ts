import { defineI18n } from 'fumadocs-core/i18n';

export const locales = [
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
] as const;

export type Locale = (typeof locales)[number];

export const localeMeta: Record<Locale, { displayName: string; hreflang: string }> = {
  en: { displayName: 'English', hreflang: 'en' },
  pl: { displayName: 'Polski', hreflang: 'pl' },
  'ko-KR': { displayName: '한국어', hreflang: 'ko-KR' },
  ta: { displayName: 'தமிழ்', hreflang: 'ta' },
  'th-TH': { displayName: 'ไทย', hreflang: 'th-TH' },
  'zh-Hans': { displayName: '简体中文', hreflang: 'zh-Hans' },
  'zh-Hant': { displayName: '繁體中文', hreflang: 'zh-Hant' },
  ru: { displayName: 'Русский', hreflang: 'ru' },
  id: { displayName: 'Bahasa Indonesia', hreflang: 'id' },
  vi: { displayName: 'Tiếng Việt', hreflang: 'vi' },
  pt: { displayName: 'Português', hreflang: 'pt-BR' },
  ja: { displayName: '日本語', hreflang: 'ja' },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function normalizeLocale(value?: string): Locale {
  return value && isLocale(value) ? value : 'en';
}

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: [...locales],
  hideLocale: 'never',
  parser: 'dot',
  fallbackLanguage: 'en',
});
