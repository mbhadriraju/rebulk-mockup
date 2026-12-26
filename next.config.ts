import type { NextConfig } from "next";

import { products } from "./app/content/platform";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    const aliases = [
      ["/products", "/platform"],
      ["/directories", "/transload-facilities"],
      ["/solutions", "/#solutions"],
      ["/whitepapers", "/blog#whitepapers"],
      ["/resources/whitepapers", "/blog#whitepapers"],
      ["/rail-services", "/rail-service-providers"],
      ["/customers", "/customer-stories"],
      ["/industries", "/#solutions"],
      ["/industries/transloaders", "/solutions/transloaders"],

      ["/products/trucking-tms", "/products/tms"],
      ["/products/flagging-management", "/products/flagging"],

    ].map(([source, destination]) => ({ source, destination, permanent: true }));
    const legacy: Record<string, string> = { yard: "yard-management", erp: "commodity-erp" };
    const redirects = products.flatMap(product => product.features.flatMap(([feature]) =>
      [feature, legacy[feature]].filter(Boolean).map(slug => ({
        source: `/products/${slug}`, destination: `/products/${product.slug}#${feature}`, permanent: false,
      }))
    ));
    return [...aliases, ...redirects, { source: "/products/ai-automation", destination: "/technology#automation", permanent: false }];
  },
};

export default nextConfig;
