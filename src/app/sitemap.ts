import type { MetadataRoute } from "next";
import { bairros, caminhoDoBairro, cidades, servicos } from "@/config/site";
import { textos } from "@/lib/blog";
import { url } from "@/lib/seo";

// O mapa do site que o Google lê em /sitemap.xml. Sai das mesmas listas que geram as páginas.
export default function sitemap(): MetadataRoute.Sitemap {
  // Só os textos do blog têm data real de atualização. Nas outras páginas o campo fica de fora,
  // porque a data do build diria ao Google que tudo mudou a cada publicação.
  const pagina = (caminho: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({ url: url(caminho), ...(lastModified ? { lastModified } : {}), changeFrequency: "monthly", priority });
  return [
    pagina("/", 1),
    pagina("/servicos", 0.9),
    ...servicos.map((s) => pagina(`/servicos/${s.slug}`, 0.9)),
    ...cidades.map((c) => pagina(`/${c.slug}`, 0.8)),
    ...bairros.map((b) => pagina(caminhoDoBairro(b), 0.6)),
    pagina("/blog", 0.7),
    ...textos().map((t) => pagina(`/blog/${t.slug}`, 0.7, t.atualizado ?? t.data)),
  ];
}
