/** @type {import('next').NextConfig} */
const nextConfig = {
  /* React strict mode for development warnings */
  reactStrictMode: true,

  /* Allow images from external domains if needed */
  images: {
    domains: [],
    unoptimized: false,
  },

  /* Suppress hydration warnings during development */
  compiler: {
    /* Remove console.log in production builds */
    // removeConsole: process.env.NODE_ENV === 'production',
  },

  /* Environment variables exposed to the browser */
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  },
};

module.exports = nextConfig;
