/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/shop/sambirani',
        destination: '/shop/pooja-things',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
