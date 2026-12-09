import type { MetadataRoute } from "next";

const siteUrl = "https://chinatriptools.com";
const lastModified = new Date("2026-10-08");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/es/",
    "/es/guias/",
    "/es/checker/",
    "/es/lista-para-viajar-a-china/",
    "/es/internet-esim-china/",
    "/es/enchufes-en-china/",
    "/es/como-pagar-en-china/",
    "/es/como-usar-didi-en-china/",
    "/es/trenes-en-china/",
    "/es/ruta-china-15-dias/",
    "/es/que-ver-en-shenzhen/",
    "/es/mejor-epoca-para-viajar-a-china/",
    "/es/visa-para-china/",
    "/es/tarjeta-de-llegada-a-china/",
    "/es/viajar-a-china-desde-argentina/",
    "/es/viajar-a-china-desde-espana/",
    "/es/viajar-a-china-desde-mexico/",
    "/es/about/",
    "/es/privacy/",
    "/es/cookies/"
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: ["/es/tarjeta-de-llegada-a-china/", "/es/guias/", "/es/viajar-a-china-desde-mexico/"].includes(path) ? new Date("2026-12-09") : path === "/es/como-usar-didi-en-china/" ? new Date("2026-11-25") : path === "/es/que-ver-en-shenzhen/" ? new Date("2026-11-20") : path === "/es/viajar-a-china-desde-espana/" ? new Date("2026-11-18") : path === "/es/ruta-china-15-dias/" ? new Date("2026-11-17") : path === "/es/mejor-epoca-para-viajar-a-china/" ? new Date("2026-10-27") : path === "/es/trenes-en-china/" ? new Date("2026-10-19") : lastModified,
    changeFrequency: path.includes("checker") ? "monthly" : "weekly",
    priority: path === "/es/" ? 1 : 0.8
  }));
}
