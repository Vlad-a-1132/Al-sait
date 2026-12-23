const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Isolated verification builds do not overwrite the running development server.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // ВАЖНО: Статический экспорт отключен, так как используются API routes для отправки email
  // Если нужен статический экспорт, раскомментируйте строки ниже и удалите API routes
  // ...(process.env.NODE_ENV === 'production' && {
  //   output: 'export',
  //   trailingSlash: true,
  //   distDir: 'out',
  // }),
  
  // Image settings
  images: {
    unoptimized: false,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
  
  // Webpack configuration for path aliases
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
    };
    return config;
  },
  
  // TypeScript support
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: process.env.NEXT_TSCONFIG_PATH || 'tsconfig.json',
  },
  
  async rewrites() {
    return [
      // Статьи остаются физически в /articles/*, но доступны пользователю как /blog/*
      {
        source: '/blog/:slug*',
        destination: '/articles/:slug*',
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/imaging/:path*',
        headers: [
          { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
      {
        // Gallery filenames include their content hash; originals are untouched.
        source: '/images/gallery-optimized/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: '/promo/promo-2',
        destination: '/promo',
        permanent: true,
      },
      {
        source: '/images/documents/novejshij-dogovor-a-s.docx',
        destination: '/images/documents/dogovor-ob-okazanii-platnyh-medicinskih-uslug-s-01-09-2026.docx',
        permanent: true,
      },
      {
        source: '/images/documents/postanovlenie-ob-utverzhdenii-pravil-predostavleniya-med-uslug.pdf',
        destination: 'https://www.consultant.ru/document/cons_doc_LAW_535622/',
        permanent: true,
      },
      {
        source: '/diagnostics/laboratory_research',
        destination: '/services/lab-tests',
        permanent: true,
      },
      // Старый порядок выдачи справок заменён актуальным документом клиники.
      {
        source: '/images/documents/poryadk-vydachi-spravok-i-medicinskih-zaklyuchenii.pdf',
        destination: '/images/documents/poryadok-vydachi-spravok-i-medicinskih-zaklyucheniy-altamed-s-2026.docx',
        permanent: true,
      },
      {
        source: '/images/documents/pravila-predostavleniya-platnyh-medicinskih-uslug-2025.pdf',
        destination: '/images/documents/pravila-predostavleniya-platnyh-medicinskih-uslug.docx',
        permanent: true,
      },
      {
        source: '/images/documents/sanehpidem-trebovaniya.pdf',
        destination: 'https://docs.cntd.ru/document/1318374862?marker=65C0IR',
        permanent: true,
      },
      // Redirect old pregnancy article slug to new one (public URL)
      {
        source: '/blog/vedenie-beremennosti-v-odintsovo',
        destination: '/blog/kak-prohodit-vedenie-beremennosti',
        permanent: true,
      },
      // Не даем индексировать и показывать /articles/* пользователю — используем /blog/*
      {
        source: '/articles/:slug*',
        destination: '/blog/:slug*',
        permanent: true,
      },
    ];
  },

  // ESLint settings
  eslint: {
    ignoreDuringBuilds: false,
  },
}

module.exports = nextConfig
