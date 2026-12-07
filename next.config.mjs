/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better dev warnings
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
      {
        // vCard behind the "Save contact" button on /connect
        source: "/instakey-pro.vcf",
        headers: [
          { key: "Content-Type", value: "text/vcard; charset=utf-8" },
          {
            key: "Content-Disposition",
            value: 'attachment; filename="InstaKey-Pro.vcf"',
          },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },

  // Redirects (clean up common trailing slash issues)
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/#services",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
