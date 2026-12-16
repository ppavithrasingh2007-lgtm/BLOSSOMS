import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, Search as SearchIcon } from 'lucide-react';
import { PageHeader, SoftCard } from '@/components/ui-kit/Primitives';
import { searchContent } from '@/lib/searchIndex';
import { Chip } from '@/components/ui-kit/Primitives';

const SUGGESTIONS = ['cramps', 'irregular periods', 'pads', 'yoga', 'menopause', 'heavy bleeding'];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const results = searchContent(query);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (query) next.set('q', query);
    else next.delete('q');
    setParams(next, { replace: true });
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <PageHeader
        eyebrow="Search"
        title="Find anything in BLOSSOM"
        description="Search the education library, conditions, products, movement routines and questions."
        tone="blossom"
      >
        <div className="relative max-w-xl">
          <SearchIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink" aria-hidden="true" />
          <label htmlFor="search-input" className="sr-only">Search BLOSSOM</label>
          <input
            id="search-input"
            type="search"
            className="field !pl-11"
            placeholder="Try “cramps”, “cup” or “irregular periods”"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />
        </div>
      </PageHeader>

      {query.trim().length < 2 ? (
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-plum">Try one of these</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className="min-h-[40px] rounded-full bg-white px-4 text-xs font-semibold text-plum ring-1 ring-border transition hover:ring-rose"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <p className="text-[0.85rem] text-ink" role="status">
            {results.length
              ? `${results.length} result${results.length === 1 ? '' : 's'} for “${query}”`
              : `No results for “${query}”`}
          </p>
          <div className="mt-4 space-y-2.5">
            {results.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-white px-4 py-3.5 shadow-soft transition hover:border-rose"
              >
                <span className="min-w-0">
                  <Chip tone="blossom">{item.type}</Chip>
                  <span className="mt-1.5 block text-[0.92rem] font-semibold">{item.title}</span>
                  <span className="mt-0.5 block text-[0.78rem] leading-snug text-ink">{item.summary}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
              </Link>
            ))}
          </div>
          {!results.length && (
            <SoftCard tone="lilac" className="mt-4">
              <h2 className="text-base font-semibold">Nothing matched</h2>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink">
                Try a shorter or more general word, such as “period”, “pain”, “flow” or “product”. Search looks at titles,
                summaries and article text inside BLOSSOM.
              </p>
            </SoftCard>
          )}
        </div>
      )}
    </div>
  );
}
