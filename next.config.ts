import type { NextConfig } from 'next';

/**
 * Next.js 15 configuration for ProveIT Catalysts
 * Enables SASS support and image optimization from external domains
 */
const nextConfig: NextConfig = {
  /* Enables SASS/SCSS processing globally */
  sassOptions: {
    includePaths: ['./src/styles'],
  },
  /* Image optimization — add external domains here as needed */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  /* Enable React strict mode for development */
  reactStrictMode: true,
};

export default nextConfig;
