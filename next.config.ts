import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/proje', destination: '/#projeler', permanent: true },
      { source: '/yol-haritasi', destination: '/#yol-haritasi', permanent: true },
      { source: '/ekip', destination: '/#ekipler', permanent: true },
      { source: '/galeri', destination: '/#galeri', permanent: true },
      { source: '/sponsorluk', destination: '/#paydaslar', permanent: true },
      { source: '/aramizda-katilin', destination: '/katil', permanent: true },
      { source: '/basvuru', destination: '/katil', permanent: true },
      { source: '/iletisim', destination: '/#iletisim', permanent: true },
    ];
  },
};

export default nextConfig;
