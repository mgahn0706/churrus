/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    agentUpgrade: "security",
  },
  compiler: {
    styledComponents: true,
  },
  images: {
    qualities: [60, 65, 72, 75],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/scenarios",
        permanent: true,
      },
      {
        source: "/scenarios/scenario/jjajang/:path*",
        destination: "/scenarios/scenario/psychic/:path*",
        permanent: true,
      },
      {
        source: "/image/scenario/jjajang/jjajang-main.png",
        destination: "/image/scenario/psychic/psychic-main.webp",
        permanent: true,
      },
      {
        source: "/image/certiciation-card/jjajang.png",
        destination: "/image/certiciation-card/psychic.webp",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/image/:path*\\.png",
        destination: "/image/:path*.webp",
      },
    ];
  },
};

module.exports = nextConfig;
