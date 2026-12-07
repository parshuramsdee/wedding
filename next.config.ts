import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep cacheComponents and partialPrefetching off: Cloudflare Workers cannot run them yet,
  // and every page answers 500. All pages are prerendered without them.
};

export default nextConfig;
