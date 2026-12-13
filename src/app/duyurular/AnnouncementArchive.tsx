'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import AnnouncementList from '@/components/AnnouncementList';
import { announcementCategories, announcements } from '../../data/announcements';

const filters = ['Tümü', ...announcementCategories] as const;
type Filter = (typeof filters)[number];

function searchable(text: string) {
  return text.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('ı', 'i');
}

const searchIndex = announcements.map((item) => ({
  item,
  text: searchable([item.title, item.summary, item.team, item.category].join(' ')),
}));

export default function AnnouncementArchive() {
  const [filter, setFilter] = useState<Filter>('Tümü');
  const [query, setQuery] = useState('');
  const terms = searchable(query.trim()).split(/\s+/);
  const results = searchIndex
    .filter(({ item, text }) => (filter === 'Tümü' || item.category === filter) && terms.every((term) => text.includes(term)))
    .map(({ item }) => item);

  return (
    <section aria-labelledby="archive-title" className="mt-9">
      <h2 id="archive-title" className="sr-only">Duyuru arşivi</h2>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative sm:w-72">
          <span className="sr-only">Duyurularda ara</span>
          <Search className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Duyurularda ara"
            className="min-h-11 w-full border-b border-border bg-transparent py-2 pr-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </label>
        <div role="group" aria-label="Duyuru kategorisi" className="flex flex-wrap gap-2">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className="min-h-11 border-b border-transparent px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:font-semibold aria-pressed:text-primary"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="mb-4 text-sm text-muted-foreground">{results.length} duyuru</p>
      {results.length > 0 ? (
        <AnnouncementList items={results} showDetails />
      ) : (
        <p className="border-y border-border py-7 text-sm text-muted-foreground">Aramana uygun duyuru bulunamadı.</p>
      )}
    </section>
  );
}
