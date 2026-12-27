import { useParams } from '@tanstack/react-router';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ComponentPropsWithoutRef } from 'react';
import { normalizeLocale } from '@/lib/i18n';
import { ParityCheckedAt, ParityCount, ParityNotYet, ParitySummary, ParityTable } from './aegisub-parity';
import { AnnotatedImage } from './annotated-image';
import { AssPreview } from './ass-preview';
import { DownloadTable, ReleaseStatus } from './download-table';
import { PageCredits } from './page-credits';
import { ThemedClip } from './themed-clip';
import { ThemedImage } from './themed-image';

const DefaultAnchor = defaultMdxComponents.a;

/** Keeps visitors in their active locale when clicking `/en/docs...` links on fallback pages. */
function LocalizedAnchor({ href, ...props }: ComponentPropsWithoutRef<'a'>) {
  const { lang } = useParams({ strict: false });
  const active = normalizeLocale(lang);
  const localizedHref =
    active !== 'en' &&
    href &&
    (href === '/en/docs' || href.startsWith('/en/docs/') || href.startsWith('/en/docs#'))
      ? `/${active}${href.slice(3)}`
      : href;

  if (DefaultAnchor) return <DefaultAnchor href={localizedHref} {...props} />;
  return <a href={localizedHref} {...props} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    a: LocalizedAnchor,
    AnnotatedImage,
    AssPreview,
    DownloadTable,
    ParityCheckedAt,
    ParityCount,
    ParityNotYet,
    ParitySummary,
    ParityTable,
    ReleaseStatus,
    PageCredits,
    ThemedClip,
    ThemedImage,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
