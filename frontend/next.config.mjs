import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The Next app lives in frontend/ but imports server code from ../backend.
  // Point tracing at the monorepo root so both packages are resolved correctly.
  outputFileTracingRoot: path.join(__dirname, ".."),
  images: {
    remotePatterns: [
      // Allow video/image thumbnails from common storage providers.
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "**.googleapis.com" },
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
    ],
  },
};

export default nextConfig;
