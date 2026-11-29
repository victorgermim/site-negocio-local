const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Caminho de arquivo em public/, com o basePath do build quando o site mora numa subpasta. */
export function asset(caminho: string) {
  return `${base}${caminho.startsWith("/") ? "" : "/"}${caminho}`;
}
