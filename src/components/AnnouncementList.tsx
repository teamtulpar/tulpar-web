import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Announcement } from '../data/announcements';
import AnnouncementDate from './AnnouncementDate';

export default function AnnouncementList({
  items,
  showDetails = false,
}: {
  items: readonly Announcement[];
  showDetails?: boolean;
}) {
  return (
    <ul className="border-y border-border">
      {items.map((item) => (
        <li
          key={item.id}
          id={showDetails ? item.id : undefined}
          className="border-b border-border last:border-b-0"
        >
          <Link
            href={`/duyurular/${item.id}`}
            className={`group grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 transition-colors hover:bg-foreground/5 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:gap-x-6 ${showDetails ? 'py-7 sm:py-9' : 'py-4 sm:py-5'}`}
          >
            <span className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground tabular-nums sm:col-span-1 sm:block">
              <AnnouncementDate date={item.date} />
              <span className="font-medium text-primary sm:mt-1 sm:block">{item.team ?? item.category}</span>
            </span>
            <div>
              <h3 className={`font-medium leading-snug tracking-tight text-foreground group-hover:text-primary ${showDetails ? 'text-xl sm:text-3xl' : 'text-lg'}`}>
                {item.title}
              </h3>
              {showDetails && <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{item.summary}</p>}
            </div>
            <ArrowUpRight className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
