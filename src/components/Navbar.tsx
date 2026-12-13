'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteData } from '../data/site';

const navLinks = [
  { href: '/#projeler', label: 'Projeler' },
  { href: '/duyurular', label: 'Duyurular' },
  { href: '/#ekipler', label: 'Ekip' },
  { href: '/#iletisim', label: 'İletişim' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-background/90 backdrop-blur-md"
      onKeyDown={(event) => {
        if (menuOpen && event.key === 'Escape') {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="site-container relative">
        <div className="flex min-h-16 items-center justify-between gap-3">
          <Link href="/" className="flex min-h-11 items-center rounded-md" onClick={() => setMenuOpen(false)}>
            <Image {...siteData.takim.logo} alt={siteData.takim.ad} className="h-auto w-20 sm:w-28" />
          </Link>
          <nav aria-label="Ana menü" className="hidden items-center gap-6 md:flex lg:gap-9">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="rounded-md py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/katil" className="button-primary nav-apply" onClick={() => setMenuOpen(false)}>
              Başvuru yap <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              ref={menuButton}
              type="button"
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-controls="mobil-menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-lg border border-white/15 bg-background/60 text-foreground md:hidden"
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav
          id="mobil-menu"
          aria-label="Mobil menü"
          hidden={!menuOpen}
          className="absolute inset-x-0 top-full border-b border-white/15 bg-background p-3 md:hidden"
        >
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-4 py-3 text-sm font-medium hover:bg-white/5">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
