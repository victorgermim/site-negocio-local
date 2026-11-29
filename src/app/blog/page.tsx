import { Cabecalho, CartaoLink, Pagina, Secao } from "@/components/pagina";
import { contato, marca, servicos } from "@/config/site";
import { dataPorExtenso, textos } from "@/lib/blog";
import { metadados } from "@/lib/seo";

const DESCRICAO = `Dicas e guias da ${marca.nome} para quem mora em ${contato.endereco.cidade}: manutenção, reparos e cuidados com a casa.`;

export const metadata = metadados({ titulo: "Blog", descricao: DESCRICAO, caminho: "/blog" });

export default function Blog() {
  const todos = textos();
  return (
    <Pagina>
      <Cabecalho
        migalhas={[{ nome: "Blog", caminho: "/blog" }]}
        rotulo="Blog"
        titulo="Dicas para cuidar da casa."
        resumo="Guias curtos e diretos. Cada texto começa pela resposta."
      />

      <Secao id="textos" rotulo="Todos os textos" titulo="Comece pela sua dúvida.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {todos.map((t) => (
            <CartaoLink key={t.slug} href={`/blog/${t.slug}`} rotulo={`${dataPorExtenso(t.data)} · ${t.leitura} min`} titulo={t.titulo} texto={t.descricao} imagem={t.capa ? { src: t.capa, alt: t.capaAlt } : null} acao="Ler o texto" />
          ))}
        </div>
      </Secao>

      <Secao id="servicos" rotulo="Serviços" titulo="Prefere que a gente resolva?">
        <div className="grid gap-5 lg:grid-cols-3">
          {servicos.map((s) => (
            <CartaoLink key={s.slug} href={`/servicos/${s.slug}`} titulo={s.nome} texto={s.descricao} />
          ))}
        </div>
      </Secao>
    </Pagina>
  );
}
