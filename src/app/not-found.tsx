import { Cabecalho, CartaoLink, Pagina, Secao } from "@/components/pagina";
import { servicos } from "@/config/site";

export const metadata = { title: "Página não encontrada", robots: { index: false } };

/** Endereço que não existe: em vez de um beco, os caminhos principais do site. */
export default function NaoEncontrada() {
  return (
    <Pagina>
      <Cabecalho migalhas={[{ nome: "Página não encontrada", caminho: "/404" }]} rotulo="Erro 404" titulo="Essa página não existe." resumo="O endereço não existe ou mudou de lugar. Veja por onde continuar." />
      <Secao id="caminhos" rotulo="Continue por aqui" titulo="Nossos serviços.">
        <div className="grid gap-5 lg:grid-cols-3">
          {servicos.map((s) => (
            <CartaoLink key={s.slug} href={`/servicos/${s.slug}`} titulo={s.nome} texto={s.descricao} />
          ))}
        </div>
      </Secao>
    </Pagina>
  );
}
