import type { Metadata } from 'next';
import ApplicationForm from '@/components/ApplicationForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Başvuru | TULPAR',
  description: 'TULPAR TEKNOFEST 2027 aday başvuru formu.',
};

export default function KatilPage() {
  return (
    <div className="paper">
      <div className="site-container pt-28 pb-20 sm:pt-32">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Ana sayfaya dön</span>
          </Link>
          <ApplicationForm />
        </div>
      </div>
    </div>
  );
}
