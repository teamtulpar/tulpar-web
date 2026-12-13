import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AnnouncementArchive from './AnnouncementArchive';

export const metadata: Metadata = {
  title: 'Duyurular | TULPAR',
  description: 'TULPAR takımının yarışma sonuçları, başvuruları ve diğer duyuruları.',
};

export default function AnnouncementsPage() {
  return (
    <div className="paper min-h-svh">
      <div className="site-container pt-28 pb-20 sm:pt-36">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" /> Ana sayfaya dön
        </Link>
        <h1 className="section-title mt-5">Duyurular</h1>
        <AnnouncementArchive />
      </div>
    </div>
  );
}
