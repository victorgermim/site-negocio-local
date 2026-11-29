import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { Medicao } from "@/components/medicao";
import { cores, inicio, integracoes, marca, URL_BASE } from "@/config/site";
import { IMAGEM_PADRAO } from "@/lib/seo";
import "./globals.css";

// Sora nos títulos, Manrope no texto corrido. Para trocar, escolha outras em next/font/google
// e mantenha os nomes das variáveis (--font-titulo e --font-texto).
const fonteTitulo = Sora({ variable: "--font-titulo", subsets: ["latin"] });
const fonteTexto = Manrope({ variable: "--font-texto", subsets: ["latin"] });

const verificacao: Metadata["verification"] = {
  ...(integracoes.googleSearchConsole ? { google: integracoes.googleSearchConsole } : {}),
  ...(integracoes.bing ? { other: { "msvalidate.01": integracoes.bing } } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(URL_BASE),
  verification: verificacao,
  // As páginas internas dão só o próprio título; o " | <nome>" entra por aqui.
  title: { default: `${marca.nome} | ${marca.slogan}`, template: `%s | ${marca.nome}` },
  description: marca.descricao,
  applicationName: marca.nome,
  authors: [{ name: marca.nome, url: URL_BASE }],
  openGraph: {
    title: `${marca.nome}: ${marca.slogan}`,
    description: inicio.resumo,
    url: "/",
    siteName: marca.nome,
    locale: "pt_BR",
    type: "website",
    images: [IMAGEM_PADRAO],
  },
  twitter: { card: "summary_large_image", images: [IMAGEM_PADRAO.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  themeColor: cores.fundo,
};

/** As cores de src/config/site.ts por cima das do tema (globals.css). */
const variaveisDeCor = {
  "--color-ink": cores.fundo,
  "--color-carvao": cores.superficie,
  "--color-osso": cores.texto,
  "--color-fogo": cores.destaque,
  "--color-fogo-700": cores.destaqueEscuro,
  "--color-muted": cores.apagado,
  "--color-muted-2": cores.apagadoEscuro,
} as React.CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" style={variaveisDeCor} className={`${fonteTitulo.variable} ${fonteTexto.variable} antialiased`}>
      <body className="min-h-dvh">
        {children}
        <Medicao />
      </body>
    </html>
  );
}
