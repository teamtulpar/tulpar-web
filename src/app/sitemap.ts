import type { MetadataRoute } from 'next';
import { announcements } from '../data/announcements';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tulpar.gaziyage.org';
  const currentDate = new Date().toISOString();

  const routes = [
    '',
    '/duyurular',
  ];

  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.9,
  }));
  return [...pages, ...announcements.map(({ id }) => ({ url: `${baseUrl}/duyurular/${id}` }))];
}
