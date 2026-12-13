import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, User } from 'lucide-react';
import { siteData } from '../data/site';
import { announcements } from '../data/announcements';
import { ShaderBackground } from '@/components/waves-shader';
import FeatureShaderCards from '@/components/feature-shader-cards';
import AnnouncementList from '@/components/AnnouncementList';

const genelKaptan = {
    rol: 'Genel Koordinatör',
    isim: 'İSİM SOYİSİM',
    foto: '',
};

const takimKaptanlari = [
    { rol: 'TULPAR Ülgen Kaptanı', isim: 'İSİM SOYİSİM' },
    { rol: 'TULPAR Roket Kaptanı', isim: 'İSİM SOYİSİM' },
    { rol: 'TULPAR Payna Kaptanı', isim: 'İSİM SOYİSİM' },
];

export default function HomePage() {
    return (
        <div className="relative isolate">
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-30">
                <ShaderBackground colorVariant="monochrome" className="h-full w-full opacity-100" />
            </div>
            <div aria-hidden="true" className="fixed inset-0 -z-20 bg-black/40 pointer-events-none" />
            <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-full h-[120vh] -z-10 pointer-events-none"
                style={{
                    maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)'
                }}
            >
                <ShaderBackground colorVariant="default" className="h-full w-full opacity-100" />
            </div>
            <section className="relative flex min-h-[70svh] flex-col overflow-hidden pt-28 pb-7 sm:min-h-[min(52rem,94svh)] sm:pt-32 sm:pb-9" aria-labelledby="tulpar-heading">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background/35" />
                <div className="site-container relative flex flex-1 flex-col justify-center py-12 sm:py-16">
                    <h1 id="tulpar-heading">
                        <Image {...siteData.takim.logo} alt="TULPAR" loading="eager" fetchPriority="high" className="h-auto w-full max-w-5xl" />
                    </h1>
                    <div className="mt-7 flex flex-col gap-1 text-white sm:mt-10 sm:flex-row sm:items-baseline sm:gap-5">
                        <p className="text-xl font-semibold tracking-tight sm:text-3xl">Araştırma ve geliştirme takımı</p>
                        <p className="text-sm text-white/80 sm:border-l sm:border-white/35 sm:pl-5 sm:text-base">{siteData.takim.okul}</p>
                    </div>
                </div>
                <div className="site-container relative">
                    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-white/30 pt-4">
                        <Link href="#projeler" className="editorial-link text-white">Projeler <ArrowDown size={17} aria-hidden="true" /></Link>
                        <Link href="/katil" className="editorial-link text-white">2027 başvuruları <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    </div>
                </div>
            </section>

            <section id="projeler" className="page-section bg-background">
                <div className="site-container">
                    <h2 className="section-title mb-7 sm:mb-10">Projeler</h2>
                    <FeatureShaderCards />
                </div>
            </section>

            <section id="duyurular" className="page-section paper">
                <div className="site-container grid gap-7 lg:grid-cols-[minmax(14rem,1fr)_2fr] lg:gap-16">
                    <div>
                        <h2 className="section-title">Duyurular</h2>
                        <Link href="/duyurular" className="editorial-link mt-3">Tüm duyurular <ArrowRight size={17} aria-hidden="true" /></Link>
                    </div>
                    <AnnouncementList items={announcements.slice(0, 3)} />
                </div>
            </section>

            <section id="ekipler" className="page-section bg-black/20">
                <div className="site-container text-center">
                    <h2 className="section-title mb-12 sm:mb-16">Ekip</h2>
                    <div className="mx-auto flex max-w-4xl flex-col items-center gap-12 sm:gap-16">
                        <div className="group flex flex-col items-center">
                            <div className="relative mb-6 grid size-32 place-items-center overflow-hidden rounded-full border-2 border-white/10 bg-black/50 transition-colors group-hover:border-primary/50 md:size-40">
                                {genelKaptan.foto ? (
                                    <Image src={genelKaptan.foto} alt="" fill sizes="(min-width: 768px) 160px, 128px" className="object-cover" />
                                ) : (
                                    <User size={48} strokeWidth={1.5} className="text-white/30" aria-hidden="true" />
                                )}
                            </div>
                            <h3 className="text-2xl font-bold tracking-wide">{genelKaptan.isim}</h3>
                            <p className="mt-2 text-sm font-medium text-primary">{genelKaptan.rol}</p>
                        </div>
                        <ul className="grid w-full gap-10 md:grid-cols-3 md:gap-8">
                            {takimKaptanlari.map(({ rol, isim }) => (
                                <li key={rol} className="group flex flex-col items-center">
                                    <div className="mb-5 grid size-24 place-items-center rounded-full border-2 border-white/10 bg-black/50 transition-colors group-hover:border-primary/50">
                                        <User size={32} strokeWidth={1.5} className="text-white/30" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-lg font-bold tracking-wide">{isim}</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">{rol}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section id="paydaslar" className="page-section bg-card">
                <div className="site-container flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
                    <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Destekleyen kurumlar</h2>
                    <div className="flex flex-wrap items-center gap-8 sm:gap-12">
                        {siteData.paydaslar.map((paydas) => (
                            <a key={paydas.id} href={paydas.url} target="_blank" rel="noopener noreferrer" className="relative block h-16 w-28 transition-opacity hover:opacity-75 sm:h-20 sm:w-36">
                                <Image src={paydas.logo} alt={paydas.ad} fill sizes="(min-width: 640px) 144px, 112px" className="object-contain brightness-0 invert" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
