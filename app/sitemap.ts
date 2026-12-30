import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { programs } from "@/content/programs";
import { audiences } from "@/content/audiences";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/programs/",
    ...programs.map((p) => `/programs/${p.slug}/`),
    "/partner/",
    ...audiences.map((a) => `/for/${a.slug}/`),
    "/get-involved/",
    "/impact/",
    "/contact/",
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
