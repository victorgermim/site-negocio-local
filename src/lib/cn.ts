export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// Botões em pílula. Cor e tamanho vêm separados para nunca somar duas classes que brigam.
const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-bold tracking-tight transition-[transform,background-color,color,border-color] duration-200 active:scale-[0.97]";

const cores = {
  /** Laranja, a cor de ação. */
  fogo: "bg-fogo text-ink hover:bg-osso",
  /** Osso, para fundos escuros. */
  claro: "bg-osso text-ink hover:bg-fogo",
  escuro: "bg-ink text-osso hover:bg-fogo hover:text-ink",
  contornoClaro: "border border-osso/35 text-osso hover:border-osso hover:bg-osso/10",
  contorno: "border border-ink/50 text-ink hover:bg-ink hover:text-osso",
};

const tamanhos = {
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-[17px]",
};

export function botao(cor: keyof typeof cores, tamanho: keyof typeof tamanhos = "md") {
  return cn(base, cores[cor], tamanhos[tamanho]);
}
