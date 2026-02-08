/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'ams3.digitaloceanspaces.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Enable compression and optimization
  compress: true,
  // Generate sitemap for SEO
  generateEtags: true,
  // Optimize CSS
  optimizeFonts: true,
  // Enable SWR for automatic revalidation
  revalidate: 3600, // 1 hour
  // Performance optimizations
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 5,
  },
};

module.exports = nextConfig;
