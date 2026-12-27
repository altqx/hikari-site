import { createFileRoute } from '@tanstack/react-router';
import { isLocale } from '@/lib/i18n';
import { searchServerFor } from '@/lib/search-index';

export const Route = createFileRoute('/api/search/$lang')({
  server: {
    handlers: {
      GET: ({ params }) => {
        if (!isLocale(params.lang)) return new Response('Not found', { status: 404 });
        return searchServerFor(params.lang).staticGET();
      },
    },
  },
});
