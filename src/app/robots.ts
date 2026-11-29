import type { MetadataRoute } from "next";
import { URL_BASE } from "@/lib/seo";

// Liberado para todos os buscadores e, pelo nome, para os robôs dos assistentes de IA
// (ChatGPT, Claude, Perplexity, Gemini): é por eles que o site é citado nas respostas.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot"], allow: "/" },
    ],
    sitemap: `${URL_BASE}/sitemap.xml`,
  };
}
