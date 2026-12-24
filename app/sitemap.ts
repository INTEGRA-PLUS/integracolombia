import type { MetadataRoute } from "next";
import { productos } from "./lib/productos";
import { SITIO } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...productos.map((p) => `/${p.slug}`), "/trabaja-con-nosotros"].map((ruta) => ({ url: `${SITIO}${ruta}` }));
}
