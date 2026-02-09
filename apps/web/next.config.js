/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr'
  }
};

module.exports = nextConfig;
