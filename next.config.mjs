/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.31.194", "192.168.137.1",],
  images: {
    remotePatterns: [{
      protocol: "https",
      hostname: "images.unsplash.com"
    }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
          
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
