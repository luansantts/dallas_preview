const isDev = process.env.NODE_ENV !== "production";
const useMockApi =
  process.env.NEXT_PUBLIC_USE_MOCK_API &&
  process.env.NEXT_PUBLIC_USE_MOCK_API.toLowerCase() === "true";
const shouldUseMockRoutes = isDev || useMockApi;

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
    if (!shouldUseMockRoutes) {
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
