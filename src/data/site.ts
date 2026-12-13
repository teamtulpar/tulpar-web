export interface YarismaItem {
    id: string;
    slug: string;
    ad: string;
    kategori: string;
    ozet: string;
    etiketler: string[];
}

export interface PaydasItem {
    id: string;
    ad: string;
    logo: string;
    url: string;
    instagram?: string;
    altAd?: string;
}

export const siteData = {
    takim: {
        ad: "TULPAR",
        logo: { src: "/images/tulpar-beyaz.svg", width: 669, height: 114 },
        tamAd: "Tulpar AR-GE Takımı",
        okul: "Gazi Üniversitesi",
        fakulte: "Teknoloji Fakültesi",
        sezon: "2026"
    },
    yarismalar: [
        {
            id: "tulpar-ulgen",
            slug: "ulgen",
            ad: "TULPAR Ülgen",
            kategori: "Hava Savunma Sistemleri (HSS)",
            ozet: "Çelikkubbe Hava Savunma Sistemleri Yarışması için çalışan TULPAR ekibi.",
            etiketler: ["Otonom Takip", "Görüntü İşleme", "Aviyonik"]
        },
        {
            id: "tulpar-roket",
            slug: "roket",
            ad: "TULPAR Roket",
            kategori: "Orta İrtifa Roket Yarışması",
            ozet: "TEKNOFEST Orta İrtifa Roket Yarışması için roket geliştiren ekip.",
            etiketler: ["Aerodinamik", "Kurtarma Sistemi", "Gömülü Yazılım"]
        },
        {
            id: "tulpar-payna",
            slug: "payna",
            ad: "TULPAR Payna",
            kategori: "Finansal Teknolojiler",
            ozet: "Finansal Teknolojiler Yarışması için yazılım ve veri analizi üzerine çalışan ekip.",
            etiketler: ["FinTech", "Veri Analitiği", "Yazılım"]
        }
    ],
    paydaslar: [
        {
            id: "gazi",
            ad: "Gazi Üniversitesi",
            logo: "/images/gazi-universitesi-logo.png",
            url: "https://gazi.edu.tr"
        },
        {
            id: "yage",
            ad: "Gazi YAGE",
            logo: "/images/yage-logo.png",
            url: "https://gaziyage.org",
            altAd: "Yazılım Araştırma ve Geliştirme Topluluğu"
        }
    ],
    iletisim: {
        linkedin: "https://www.linkedin.com/company/teamtulpar",
        instagram: "https://www.instagram.com/gazi.tulparr/",
        eposta: "iletisim@tulparulgen.gazi.edu.tr"
    }
};
