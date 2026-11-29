import { Como } from "@/components/como";
import { Cabecalho, CartaoLink, Chamada, DadosEstruturados, type Migalha, Pagina, Perguntas, Pilulas, Secao } from "@/components/pagina";
import { contato, listaDeServicos, marca, type Pergunta, servicos } from "@/config/site";
import { dadosServico } from "@/lib/seo";

// A página de um lugar (cidade ou bairro). O miolo é o mesmo para todos; o que muda, e o que
// faz cada página valer por si, é o texto próprio do lugar, que vem de src/config/site.ts.

type Props = {
  /** "no Centro Exemplo", "na Cidade Exemplo". */
  onde: string;
  /** "no Centro Exemplo, na Cidade Exemplo": o lugar com a cidade, para as perguntas. */
  ondeCompleto: string;
  /** "Centro Exemplo, Cidade Exemplo, SP", para os dados estruturados. */
  lugar: string;
  rotulo: string;
  caminho: string;
  migalhas: readonly Migalha[];
  descricao: string;
  texto: readonly string[];
  destaques?: readonly string[];
  /** Links para os outros lugares, já agrupados. */
  vizinhos: readonly { titulo: string; itens: readonly { href: string; nome: string }[] }[];
};

function perguntasDoLugar(ondeCompleto: string): Pergunta[] {
  return [
    {
      pergunta: `A ${marca.nome} atende ${ondeCompleto}?`,
      resposta: `Sim. A ${marca.nome} atende ${ondeCompleto}. Mande uma mensagem pelo WhatsApp ${contato.whatsappExibicao} contando o que precisa e a gente confirma o horário.`,
    },
    {
      pergunta: "Como funciona o orçamento?",
      resposta: "Você conta o que precisa, com uma foto se puder, e recebe o orçamento por escrito, com prazo e valor. Só começamos depois que você aprovar.",
    },
    {
      pergunta: "Qual é o horário de atendimento?",
      resposta: contato.horario,
    },
  ];
}

export function PaginaLocal({ onde, ondeCompleto, lugar, rotulo, caminho, migalhas, descricao, texto, destaques, vizinhos }: Props) {
  const perguntas = perguntasDoLugar(ondeCompleto);
  const mensagem = `Olá! Vim pelo site. Estou ${ondeCompleto} e quero um orçamento.`;
  return (
    <Pagina>
      <DadosEstruturados dados={dadosServico({ nome: `${listaDeServicos()} ${onde}`, descricao, caminho, lugar })} />
      <Cabecalho migalhas={migalhas} rotulo={rotulo} titulo={`${marca.nome} ${onde}`} resumo={descricao} mensagem={mensagem} segundo={{ rotulo: "Ver serviços", href: "#servicos" }} />

      <Secao id="lugar" rotulo="O lugar" titulo={`Atendimento ${onde}.`}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-osso/80 lg:col-span-7 lg:text-xl" data-revelar>
            {texto.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
          {destaques && destaques.length > 0 && (
            <div className="lg:col-span-4 lg:col-start-9" data-revelar>
              <h3 className="rotulo text-muted">O que mais atendemos {onde}</h3>
              <ul className="mt-5 border-b border-osso/15">
                {destaques.map((d) => (
                  <li key={d} className="border-t border-osso/15 py-4 text-lg font-semibold">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Secao>

      <Secao id="servicos" rotulo="Serviços" titulo={`O que fazemos ${onde}.`}>
        <div className="grid gap-5 lg:grid-cols-3">
          {servicos.map((s) => (
            <CartaoLink key={s.slug} href={`/servicos/${s.slug}`} titulo={`${s.nome} ${onde}`} texto={s.entregas.map((e) => e.titulo).join(". ") + "."} />
          ))}
        </div>
      </Secao>

      <Como />

      <Secao id="perguntas" rotulo="Perguntas frequentes" titulo="Dúvidas de quem é daqui.">
        <Perguntas perguntas={perguntas} />
        <div className="mt-12 max-w-[60rem]">
          <Chamada titulo="Peça um orçamento." texto="Conte o que você precisa e receba o valor antes de qualquer coisa começar." mensagem={mensagem} />
        </div>
      </Secao>

      <Secao id="lugares" rotulo="Onde atendemos" titulo="Outros lugares.">
        <div className="space-y-9">
          {vizinhos
            .filter((g) => g.itens.length > 0)
            .map((grupo) => (
              <div key={grupo.titulo}>
                <h3 className="rotulo mb-4 text-muted">{grupo.titulo}</h3>
                <Pilulas itens={grupo.itens} />
              </div>
            ))}
        </div>
      </Secao>
    </Pagina>
  );
}
