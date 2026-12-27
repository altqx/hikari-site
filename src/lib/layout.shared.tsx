import { type Translations, uiTranslations } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { i18n, type Locale, locales } from './i18n';
import { appName, appRepoUrl } from './shared';
import { getMessages } from './site-i18n';

const uiOverrides = Object.fromEntries(locales.map((code) => [code, getMessages(code).ui])) as Record<
  Locale,
  Partial<Translations>
>;

export const translations = i18n.translations().extend(uiTranslations()).add(uiOverrides);

export function baseOptions(locale: string): BaseLayoutProps {
  const m = getMessages(locale);
  return {
    nav: {
      title: (
        <>
          <img src="/favicon.svg" alt="" width={26} height={22} />
          {appName}
        </>
      ),
      url: `/${locale}`,
    },
    links: [
      { text: m.nav.guides, url: `/${locale}/docs`, active: 'nested-url' },
      { text: m.nav.download, url: `/${locale}#download`, active: 'none' },
    ],
    githubUrl: appRepoUrl,
  };
}
