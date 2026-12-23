import { Abre } from "./Movimento";
import { site } from "@/lib/site";

export function Rodape() {
  return (
    <footer className="margem overflow-clip bg-tinta pb-8 pt-[clamp(5rem,12vh,8rem)] text-papel">
      <p aria-hidden className="letreiro text-[24.3vw]"><Abre ate={150}>Diva</Abre></p>
      <div className="mt-[clamp(3rem,6vw,5rem)] flex flex-col justify-between gap-8 border-t border-papel/30 pt-6 lg:flex-row">
        <p className="text-lg">Diva da Prospecção, por Bianca Lolli.</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-lg">
          {site.canais.map((c) => <li key={c.nome}><a className="py-2 hover:text-magenta" href={c.url} target="_blank" rel="noopener">{c.nome}</a></li>)}
          <li><a className="py-2 hover:text-magenta" href="#inicio">Voltar para a entrada</a></li>
        </ul>
      </div>
    </footer>
  );
}
