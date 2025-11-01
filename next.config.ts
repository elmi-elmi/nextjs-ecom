import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            { protocol: 'https', hostname: 'source.unsplash.com' },
            {
                protocol: "https",
                hostname: "loremflickr.com",
            },
            {
                protocol: "https",
                hostname: "picsum.photos",
            },
        ],
        loader: "custom",
        loaderFile: "./unsplash-loader.js",
    },
};

export default nextConfig;
