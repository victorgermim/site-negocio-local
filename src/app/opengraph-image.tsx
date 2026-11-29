import { ImageResponse } from "next/og";
import { cores, marca } from "@/config/site";

// A imagem que aparece quando um link do site é compartilhado (WhatsApp, redes sociais).
// Gerada no build com o nome, o slogan e as cores de src/config/site.ts.
export const alt = `${marca.nome}: ${marca.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ImagemDeCompartilhamento() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: cores.fundo, color: cores.texto }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: cores.destaque }} />
          <div style={{ fontSize: 44, fontWeight: 700 }}>{marca.nome}</div>
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>{marca.slogan}</div>
        <div style={{ fontSize: 30, color: cores.destaque }}>{marca.dominio}</div>
      </div>
    ),
    size,
  );
}
