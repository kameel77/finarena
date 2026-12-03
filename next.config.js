/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/uslugi', destination: '/build', permanent: true },
      { source: '/uslugi/ai', destination: '/build#ai', permanent: true },
      { source: '/uslugi/automatyzacje', destination: '/build#automatyzacja', permanent: true },
      { source: '/uslugi/mvp', destination: '/build#scale', permanent: true },
      { source: '/uslugi/mentoring', destination: '/leadership#mentoring', permanent: true },
      { source: '/uslugi/rozwoj-przywodztwa', destination: '/leadership#przywodztwo', permanent: true },
      { source: '/uslugi/innowacje-kultura-organizacji', destination: '/leadership#kultura', permanent: true },
      { source: '/uslugi/gallup-mapy-kompetencji', destination: '/leadership/mapy-kompetencji', permanent: true },
      { source: '/produkty/groupos', destination: '/produkty/izzyday', permanent: true },
    ];
  },
  output: 'standalone',
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: true,
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  // Enable runtime environment variables for Coolify
  env: {
    GHOST_URL: process.env.GHOST_URL,
    GHOST_CONTENT_API_KEY: process.env.GHOST_CONTENT_API_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
    CONTACT_FORM_ENDPOINT: process.env.CONTACT_FORM_ENDPOINT,
  },
  // Public runtime config (available on both client and server)
  publicRuntimeConfig: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://finarena.pl',
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Finarena',
  },
  // Server runtime config (server only)
  serverRuntimeConfig: {
    ghostUrl: process.env.GHOST_URL,
    ghostApiKey: process.env.GHOST_CONTENT_API_KEY,
    contactFormEndpoint: process.env.CONTACT_FORM_ENDPOINT,
  },
  images: {
    domains: ['localhost', 'cms.finarena.pl'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.finarena.pl',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
