import medidas from "@/lib/fotos.json";

type Props = { nome: keyof typeof medidas; alt: string; sizes: string; className?: string; prioridade?: boolean };

export function Foto({ nome, alt, sizes, className, prioridade }: Props) {
  const { width, height, larguras } = medidas[nome];
  const arquivo = (l: number) => `/fotos/${nome}-${l}.webp`;
  return (
    <img
      src={arquivo(larguras[larguras.length - 1])}
      srcSet={larguras.map((l) => `${arquivo(l)} ${l}w`).join(", ")}
      sizes={sizes} width={width} height={height} alt={alt} className={className}
      loading={prioridade ? "eager" : "lazy"} fetchPriority={prioridade ? "high" : "auto"} decoding="async"
    />
  );
}
