/** @type {import("next").NextConfig} */
const nextConfig = {
  // Imagens servidas como estão (sem o otimizador do Next), o que permite hospedar em qualquer servidor Node.
  images: { unoptimized: true },
  // Para o site morar numa subpasta (ex.: exemplo.com/site), defina NEXT_PUBLIC_BASE_PATH no .env.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
};

export default nextConfig;
