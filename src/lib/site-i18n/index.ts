import { type Locale, normalizeLocale } from '@/lib/i18n';
import { en } from './en';
import { id } from './id';
import { ja } from './ja';
import { koKR } from './ko-KR';
import { pl } from './pl';
import { pt } from './pt';
import { ru } from './ru';
import { ta } from './ta';
import { thTH } from './th-TH';
import type { SiteMessages } from './types';
import { vi } from './vi';
import { zhHans } from './zh-Hans';
import { zhHant } from './zh-Hant';

export { formatMessage, type SidebarSection, type SiteMessages, type TileCopy } from './types';

export const siteMessages: Record<Locale, SiteMessages> = {
  en,
  pl,
  'ko-KR': koKR,
  ta,
  'th-TH': thTH,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ru,
  id,
  vi,
  pt,
  ja,
};

export function getMessages(lang?: string): SiteMessages {
  return siteMessages[normalizeLocale(lang)];
}
