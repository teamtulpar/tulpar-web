"use client"

import { Warp } from "@paper-design/shaders-react"
import { ArrowUpRight, Shield, Rocket, LineChart } from "lucide-react"
import { siteData } from "../data/site"
import Link from "next/link"

export default function FeatureShaderCards() {
    const getShaderConfig = (index: number) => {
        const configs = [
            { proportion: 0.3, softness: 0.8, distortion: 0.15, swirl: 0.6, swirlIterations: 8, shape: "checks" as const, shapeScale: 0.08, colors: ["#081322", "#102844", "#0a1b2e", "#163350"] },
            { proportion: 0.4, softness: 1.2, distortion: 0.2, swirl: 0.9, swirlIterations: 12, shape: "checks" as const, shapeScale: 0.12, colors: ["#0a1727", "#16365c", "#10243a", "#1b3d64"] },
            { proportion: 0.2, softness: 1.0, distortion: 0.1, swirl: 0.5, swirlIterations: 6, shape: "checks" as const, shapeScale: 0.15, colors: ["#071523", "#102d47", "#0c2031", "#153650"] }
        ]
        return configs[index % configs.length]
    }

    const getIcon = (kategori: string) => {
        const k = kategori.toLowerCase();
        if (k.includes("hava") || k.includes("ülgen")) return <Shield className="w-8 h-8 text-white" strokeWidth={1.5} />;
        if (k.includes("roket")) return <Rocket className="w-8 h-8 text-white" strokeWidth={1.5} />;
        if (k.includes("finans") || k.includes("payna")) return <LineChart className="w-8 h-8 text-white" strokeWidth={1.5} />;
        return <Shield className="w-8 h-8 text-white" strokeWidth={1.5} />;
    }

    const getYarismaAdi = (id: string) => {
        if (id.includes("ulgen")) return "Çelikkubbe Hava Savunma Sistemleri Yarışması";
        if (id.includes("roket")) return "Orta İrtifa Roket Yarışması";
        if (id.includes("payna")) return "Finansal Teknolojiler Yarışması";
        return "";
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {siteData.yarismalar.map((proje, index) => (
                <Link
                    href={`/projeler/${proje.slug}`}
                    key={proje.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-card transition-colors hover:border-primary/60"
                >
                    <div className="relative isolate flex h-28 items-center justify-between overflow-hidden border-b border-white/12 bg-secondary px-5 sm:h-36 lg:h-40 lg:px-7" aria-hidden="true">
                        <div className="absolute inset-0 -z-20">
                            <Warp style={{ height: "100%", width: "100%" }} {...getShaderConfig(index)} scale={1} rotation={0} speed={0.5} />
                        </div>
                        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/65 to-transparent" />
                        <div className="grid size-12 place-items-center rounded-xl border border-white/20 bg-background/55 lg:size-14">
                            {getIcon(proje.kategori)}
                        </div>
                        <ArrowUpRight size={22} className="text-primary transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                    </div>
                    <div className="flex grow flex-col p-5 lg:p-7">
                        <p className="mb-2 text-xs font-medium leading-relaxed text-primary md:min-h-9">
                            {getYarismaAdi(proje.id)}
                        </p>
                        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white lg:text-3xl">{proje.ad}</h3>
                        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{proje.ozet}</p>
                        <ul className="mt-auto flex flex-wrap gap-2">
                            {proje.etiketler.map((etiket) => (
                                <li key={etiket} className="rounded-md border border-white/10 px-2 py-1 text-xs text-foreground">{etiket}</li>
                            ))}
                        </ul>
                    </div>
                </Link>
            ))}
        </div>
    )
}
