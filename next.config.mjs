/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/collections/coffee-tables',
        destination: '/collections/wooden-coffee-tables',
        permanent: true,
      },
      {
        source: '/collections/side-tables',
        destination: '/collections/wooden-side-tables',
        permanent: true,
      },
      {
        source: '/collections/stools',
        destination: '/collections/wooden-stools',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
