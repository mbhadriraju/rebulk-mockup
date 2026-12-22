import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      ["/products", "/platform"],
      ["/directories", "/transload-facilities"],
      ["/solutions", "/#solutions"],
      ["/technology", "/integrations/hardware"],
      ["/whitepapers", "/blog#whitepapers"],
      ["/resources/whitepapers", "/blog#whitepapers"],
      ["/rail-services", "/rail-service-providers"],
      ["/customers", "/customer-stories"],
      ["/industries", "/#solutions"],
      ["/industries/transloaders", "/solutions/transloaders"],
      ["/products/yard-management", "/products/yard"],
      ["/products/trucking-tms", "/products/tms"],
      ["/products/flagging-management", "/products/flagging"],
      ["/products/commodity-erp", "/products/erp"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
