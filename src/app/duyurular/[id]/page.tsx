import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnnouncementDate from '@/components/AnnouncementDate';
import { announcements } from '../../../data/announcements';

type AnnouncementPageProps = {
  params: Promise<{ id: string }>;
};

function getAnnouncement(id: string) {
  const announcement = announcements.find((item) => item.id === id);
  if (!announcement) notFound();
  return announcement;
}

export function generateStaticParams() {
  return announcements.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: AnnouncementPageProps): Promise<Metadata> {
  const { id } = await params;
  const announcement = getAnnouncement(id);
  return {
    title: `${announcement.title} | TULPAR`,
    description: announcement.summary,
  };
}

export default async function AnnouncementPage({ params }: AnnouncementPageProps) {
  const { id } = await params;
  const announcement = getAnnouncement(id);

  return (
    <div className="paper">
      <div className="site-container pt-28 pb-24 sm:pt-36">
        <Link href="/duyurular" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" /> Tüm duyurular
        </Link>

        <article aria-labelledby="duyuru-baslik" className="mt-5">
          <h1 id="duyuru-baslik" className="section-title max-w-5xl">{announcement.title}</h1>
          <div className="mt-8 grid gap-6 border-y border-border py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 sm:py-9">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:block">
              <span className="text-muted-foreground tabular-nums"><AnnouncementDate date={announcement.date} /></span>
              <span className="font-medium text-primary sm:mt-1 sm:block">{announcement.team ?? announcement.category}</span>
            </p>
            <div>
              <p className="max-w-prose text-base leading-relaxed text-foreground sm:text-lg">{announcement.summary}</p>
              <Link href={announcement.href} className="editorial-link mt-5 text-primary">
                {announcement.action} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
