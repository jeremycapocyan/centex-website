import type { NextConfig } from "next";

const legacyPages = [
  ["/index.html", "/"],
  ["/about-us.html", "/#about"],
  ["/auto-insurance.html", "/insurance/auto/"],
  ["/home-insurance.html", "/insurance/home/"],
  ["/commercial-insurance.html", "/insurance/commercial/"],
  ["/commercial-truck-insurance.html", "/insurance/commercial-truck/"],
  ["/renters-insurance.html", "/insurance/renters/"],
  ["/life-insurance.html", "/insurance/life/"],
  ["/umbrella-insurance.html", "/insurance/umbrella/"],
  ["/client-center.html", "/client-center/"],
  ["/contact-your-carrier.html", "/client-center/#carrier-support"],
  ["/compare-quotes.html", "/quote/"],
  ["/blog.html", "/blog/"],
  ["/contact-us.html", "/#contact"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return legacyPages.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
