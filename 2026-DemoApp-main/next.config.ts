import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tudublin111.b-cdn.net",
      },
    ],
  },
};
module.exports = nextConfig;