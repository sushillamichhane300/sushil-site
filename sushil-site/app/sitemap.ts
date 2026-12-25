import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Teaching from "@/models/Teaching";

const site = "https://www.sushillamichhane03.com.np";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const pages: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/teaching",
    "/gallery",
    "/gallery/videos",
  ].map((path) => ({ url: site + path }));

  try {
    await connectDB();
    const posts = await Teaching.find({ status: "published" })
      .select("updatedAt")
      .lean();
    for (const p of posts as any[]) {
      pages.push({ url: `${site}/teaching/${p._id}`, lastModified: p.updatedAt });
    }
  } catch (error) {
    console.error(error);
  }
  return pages;
}
