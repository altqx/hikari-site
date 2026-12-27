import { useParams } from '@tanstack/react-router';
import { Bug, SquarePen } from 'lucide-react';
import { apiReferencePath } from '@/lib/docs-export';
import { editUrl, reportUrl } from '@/lib/shared';
import { getMessages } from '@/lib/site-i18n';

export function PageActions({ path, url, title }: { path: string; url: string; title: string }) {
  const { lang } = useParams({ strict: false });
  const m = getMessages(lang).docs;
  const linkClass =
    'inline-flex items-center gap-1.5 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground';

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4">
      {path !== apiReferencePath && (
        <a href={editUrl(path)} className={linkClass} target="_blank" rel="noreferrer noopener">
          <SquarePen className="size-4" />
          {m.editOnGitHub}
        </a>
      )}
      <a href={reportUrl(url, title)} className={linkClass} target="_blank" rel="noreferrer noopener">
        <Bug className="size-4" />
        {m.reportProblem}
      </a>
    </div>
  );
}
