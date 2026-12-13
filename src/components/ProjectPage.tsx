import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ShaderBackground } from './waves-shader';
import { siteData } from '../data/site';

export default function ProjectPage({ slug, history }: { slug: string; history?: string }) {
  const project = siteData.yarismalar.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
          <ShaderBackground className="size-full opacity-45" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-background via-background/75 to-background/40" />
        <div className="site-container">
          <Link href="/#projeler" className="editorial-link text-muted-foreground">
            <ArrowLeft size={17} aria-hidden="true" /> Tüm projeler
          </Link>
          <h1 className="section-title mt-6">{project.ad}</h1>
          <div className="mt-8 grid gap-5 border-t border-white/20 pt-5 sm:grid-cols-[1fr_2fr] sm:gap-10">
            <p className="text-sm font-medium text-primary">{project.kategori}</p>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground sm:text-xl">{project.ozet}</p>
          </div>
        </div>
      </section>
      <div className="paper">
        <div className="site-container py-12 sm:py-16">
          <dl className="border-y border-border">
            <div className="grid gap-4 border-b border-border py-6 sm:grid-cols-[1fr_2fr] sm:gap-10">
              <dt className="text-sm text-muted-foreground">Çalışma alanları</dt>
              <dd>{project.etiketler.join(' / ')}</dd>
            </div>
            {history && (
              <div className="grid gap-4 border-b border-border py-6 sm:grid-cols-[1fr_2fr] sm:gap-10">
                <dt className="text-sm text-muted-foreground">Proje geçmişi</dt>
                <dd className="max-w-prose">{history}</dd>
              </div>
            )}
            <div className="grid gap-1 py-3 sm:grid-cols-[1fr_2fr] sm:items-center sm:gap-10">
              <dt className="text-sm text-muted-foreground">TEKNOFEST 2027</dt>
              <dd><Link href="/katil" className="editorial-link text-primary">Başvuru formu <ArrowUpRight size={17} aria-hidden="true" /></Link></dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
