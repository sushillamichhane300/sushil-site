import type { MetadataRoute } from "next";

const site = "https://www.sushillamichhane03.com.np";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/gallery", "/gallery/videos"].map((path) => ({
    url: site + path,
  }));
}
