/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prevent static prerendering — all pages are dynamic (auth-gated)
  // This is expected for Firebase Auth apps
  experimental: {},
  // Skip static generation errors — pages will render on-demand
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
