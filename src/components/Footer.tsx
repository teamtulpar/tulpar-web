import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/site';

export default function Footer() {
  const { eposta, instagram, linkedin } = siteData.iletisim;

  return (
    <footer id="iletisim" className="border-t border-white/10 bg-[#081726]">
      <div className="site-container">
        <div className="grid items-end gap-x-12 gap-y-7 py-11 sm:grid-cols-[2fr_1fr] sm:py-16">
          <div className="min-w-0">
            <h2 className="text-3xl font-medium tracking-tight sm:text-5xl">Sponsorluk ve iş birliği</h2>
            <a href={`mailto:${eposta}`} className="editorial-link mt-2 break-all text-primary">
              {eposta} <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
            </a>
          </div>
          <nav aria-label="TULPAR sosyal medya" className="flex flex-wrap gap-x-5 sm:justify-end">
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="editorial-link">Instagram <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="editorial-link">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-white/15 py-6">
          <Link href="/" className="block w-24">
            <Image {...siteData.takim.logo} alt="TULPAR" className="h-auto w-full" />
          </Link>
          <p className="text-sm text-muted-foreground">{siteData.takim.okul}</p>
          <Link href="/katil" className="editorial-link">Başvuru <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
