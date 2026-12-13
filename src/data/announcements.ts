export const announcementCategories = ['Yarışma', 'Başvuru'] as const;

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: (typeof announcementCategories)[number];
  team?: string;
  date?: string;
  href: string;
  action: string;
}

// Sitedeki gösterim sırası. Duyuru tarihi YYYY-MM-DD biçiminde yazılır.
export const announcements: readonly Announcement[] = [
  {
    id: 'celikkubbe-otr',
    title: 'Çelikkubbe HSS, ÖTR aşamasını geçti',
    summary: 'TULPAR Ülgen ekibi, Çelikkubbe Hava Savunma Sistemleri Yarışması’nda Ön Tasarım Raporu (ÖTR) aşamasını geçti.',
    category: 'Yarışma',
    team: 'TULPAR Ülgen',
    date: '2026-12-13',
    href: '/projeler/ulgen',
    action: 'Projeyi incele',
  },
  {
    id: 'celikkubbe-ktr',
    title: 'Çelikkubbe HSS KTR sonucu açıklandı: 96/100',
    summary: 'TULPAR Ülgen ekibi, Kritik Tasarım Raporu (KTR) değerlendirmesinde 100 üzerinden 96 puan aldı.',
    category: 'Yarışma',
    team: 'TULPAR Ülgen',
    date: '2026-12-13',
    href: '/projeler/ulgen',
    action: 'Projeyi incele',
  },
  {
    id: 'basvurular-2027',
    title: '2027 dönemi başvuruları başladı',
    summary: 'TULPAR’ın TEKNOFEST 2027 dönemi için aday başvuru formu açıldı.',
    category: 'Başvuru',
    date: '2026-12-13',
    href: '/katil',
    action: 'Başvuru formuna git',
  },
];
