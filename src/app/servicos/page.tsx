import { Como } from "@/components/como";
import { Cabecalho, CartaoLink, Pagina, Pilulas, Secao } from "@/components/pagina";
import { bairros, caminhoDoBairro, cidades, contato, listaDeServicos, marca, servicos } from "@/config/site";
import { metadados } from "@/lib/seo";

const DESCRICAO = `${listaDeServicos()} em ${contato.endereco.cidade} e região. ${marca.nome}: orçamento sem custo, hora marcada e garantia.`;

export const metadata = metadados({ titulo: `Serviços em ${contato.endereco.cidade}`, descricao: DESCRICAO, caminho: "/servicos" });

export default function Servicos() {
  return (
    <Pagina>
      <Cabecalho migalhas={[{ nome: "Serviços", caminho: "/servicos" }]} rotulo="Serviços" titulo={`O que a ${marca.nome} faz`} resumo={marca.descricao} mensagem={contato.mensagemPadrao} />

      <Secao id="servicos" rotulo="Serviços" titulo="Escolha o que você precisa.">
        <div className="grid gap-5 lg:grid-cols-3">
          {servicos.map((s) => (
            <CartaoLink key={s.slug} href={`/servicos/${s.slug}`} titulo={s.nome} texto={s.descricao} />
          ))}
        </div>
      </Secao>

      <Como />

      <Secao id="lugares" rotulo="Onde atendemos" titulo="Cidades e bairros atendidos.">
        <Pilulas itens={[...cidades.map((c) => ({ href: `/${c.slug}`, nome: c.nome })), ...bairros.map((b) => ({ href: caminhoDoBairro(b), nome: b.nome }))]} />
      </Secao>
    </Pagina>
  );
}
