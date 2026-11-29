# Site para negócio local com SEO por cidade e bairro

Modelo white label, open source, de site para **qualquer negócio local**: prestador de serviço, clínica, restaurante, loja, oficina, salão. Você troca um arquivo de configuração e o site inteiro passa a ter a sua marca, os seus serviços e os lugares que você atende, com uma página para cada serviço, cada cidade e cada bairro.

O exemplo que vem pronto é a fictícia **Empresa Exemplo**, de serviços para casa, atendendo a **Cidade Exemplo** e quatro bairros fictícios.

## Para quem é

- Quem faz sites para pequenos negócios e quer um ponto de partida rápido, bonito e bem resolvido para SEO local.
- Donos de negócio com alguma familiaridade com código que querem um site próprio, rápido e sem mensalidade de construtor de sites.

## Recursos

- **Páginas geradas a partir da configuração**: uma por serviço (`/servicos/<serviço>`), uma por cidade (`/<cidade>`) e uma por bairro (`/<cidade>/<bairro>`), todas estáticas.
- **SEO local**: título, descrição e endereço canônico em cada página; dados estruturados (JSON-LD) do negócio (`LocalBusiness` ou o tipo que você escolher), dos serviços, da trilha de navegação (`BreadcrumbList`), das perguntas frequentes (`FAQPage`) e dos textos do blog (`BlogPosting`).
- **`/sitemap.xml`**, **`/robots.txt`** e **`/llms.txt`** (resumo do site para assistentes de IA), gerados das mesmas listas.
- **Imagem de compartilhamento** gerada no build com o nome, o slogan e as cores da marca.
- **Blog em Markdown** (`conteudo/blog`): cada arquivo vira uma página, com índice lateral, tempo de leitura, chamada para o WhatsApp no meio do texto e perguntas frequentes que viram dados estruturados.
- **WhatsApp em todo lugar**: os botões abrem a conversa com a mensagem já escrita, dizendo de que página a pessoa veio.
- **Animações** com GSAP e rolagem suave com Lenis, desligadas para quem pede menos movimento.
- **Google Analytics opcional**, com eventos de clique nos botões de contato.
- Tudo renderizado no servidor: o texto já chega pronto no HTML.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) e React 19
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP](https://gsap.com) e [Lenis](https://lenis.darkroom.engineering)
- [marked](https://marked.js.org) para o blog
- [Phosphor Icons](https://phosphoricons.com)
- TypeScript e ESLint

## Como rodar

Precisa do Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site de produção
npm run start    # serve o build
npm run lint
```

Nenhuma variável de ambiente é obrigatória. Veja `.env.example` se o site for morar numa subpasta.

## Como personalizar a marca

Quase tudo está em **`src/config/site.ts`**:

| O quê | Onde no arquivo |
| --- | --- |
| Nome, slogan, descrição, domínio, tipo do negócio | `marca` |
| WhatsApp, e-mail, endereço, horário, redes sociais | `contato` |
| Google Analytics, Search Console, Bing | `integracoes` |
| Cores | `cores` |
| Textos da página inicial, passos e diferenciais | `inicio`, `passos`, `diferenciais` |
| Serviços (cada um vira uma página) | `servicos` |
| Cidades e bairros (cada um vira uma página) | `cidades`, `bairros` |
| Perguntas frequentes da página inicial | `perguntasGerais` |

Fora dele:

- **Logo**: troque `public/logo.svg` (aparece no topo e no rodapé).
- **Ícone da aba**: troque `src/app/icon.svg`.
- **Fontes**: em `src/app/layout.tsx`, troque `Sora` e `Manrope` por outras do `next/font/google`.
- **Textos do blog**: os arquivos `.md` de `conteudo/blog`. Os três que vêm no modelo são exemplos; apague e escreva os seus.

### Dicas de SEO local

- Escreva um texto **próprio** para cada cidade e bairro. Páginas iguais trocando só o nome do lugar são tratadas pelo Google como conteúdo repetido.
- Use no `titulo` de cada serviço as palavras que o cliente pesquisaria ("Eletricista na Cidade Exemplo").
- Mantenha nome, telefone e endereço iguais no site, no Perfil da Empresa no Google e nas redes.

### Escrevendo no blog

Crie `conteudo/blog/<endereco-do-texto>.md`:

```markdown
---
titulo: Título do texto
descricao: Uma frase para o Google.
data: 2026-01-15
servico: manutencao-eletrica
capaAlt: Descrição da capa
---

Texto em Markdown. Uma linha só com [[contato]] vira a chamada para o WhatsApp.

## Perguntas frequentes

### Uma pergunta?

A resposta. Elas viram dados estruturados (FAQPage).
```

Capa opcional: `public/blog/<endereco-do-texto>.webp` (1600×900) e `.jpg` (1200×630, para compartilhamento).

## Estrutura de pastas

```
conteudo/blog/            textos do blog em Markdown
public/                   logo e arquivos estáticos
src/
  config/site.ts          a configuração do site (marca, contato, serviços, lugares)
  app/
    page.tsx              página inicial
    servicos/             lista de serviços e uma página por serviço
    [cidade]/             uma página por cidade
    [cidade]/[bairro]/    uma página por bairro
    blog/                 lista e páginas dos textos
    sitemap.ts, robots.ts, llms.txt/, opengraph-image.tsx
    layout.tsx, globals.css, icon.svg, not-found.tsx
  components/             topo, rodapé, blocos das páginas, animações
  lib/                    SEO e dados estruturados, blog, GSAP, rolagem
```

## Licença

[MIT](LICENSE).
