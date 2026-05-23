/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
      },
    ],
  },
  experimental: {
    allowedOrigins: ['my-app.com', '*.my-app.com'],
  },
  // We'll also add it top-level just in case depending on the exact next.js patch version
  allowedDevOrigins: ['192.168.1.5', '0.0.0.0'],
};

export default nextConfig;
