/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/Sterlin-Shop',
  assetPrefix: '/Sterlin-Shop/',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
