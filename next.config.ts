/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [],
  },
  // Enable experimental features if needed
  experimental: {
    // appDir: true, // Already enabled in Next.js 13+
  },
};

module.exports = nextConfig;