const isDev = process.env.NODE_ENV !== "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "picsum.photos",
      "imgmenudallas.s3.sa-east-1.amazonaws.com",
      "images.unsplash.com",
    ],
  },
  async rewrites() {
    if (!isDev) {
      return [];
    }

    return [
      {
        source: "/home/:subdomain",
        destination: "/json/index.json",
      },
      {
        source: "/:userId/grupodeproduto",
        destination: "/json/grupodeproduto.json",
      },
      {
        source: "/:userId/produtos",
        destination: "/json/produtos.json",
      },
      {
        source: "/:userId/promocao",
        destination: "/json/promocao.json",
      },
    ];
  },
};

module.exports = nextConfig;
