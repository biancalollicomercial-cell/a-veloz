import { Curva, Letreiro } from "./Movimento";
import { site } from "@/lib/site";

export function Rodape() {
  return (
    <footer className="overflow-clip bg-tinta pb-8 text-papel">
      <Curva de="magenta" />
      <div className="margem">
      <p aria-hidden><Letreiro className="text-[40vw]">Diva</Letreiro></p>
      <div className="mt-[clamp(3rem,6vw,5rem)] flex flex-col justify-between gap-8 border-t border-papel/30 pt-6 lg:flex-row">
        <p className="text-lg">Diva da Prospecção, por Bianca Lolli.</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-lg">
          {site.canais.map((c) => <li key={c.nome}><a className="py-2 hover:text-magenta" href={c.url} target="_blank" rel="noopener">{c.nome}</a></li>)}
          <li><a className="py-2 hover:text-magenta" href="#inicio">Voltar para a entrada</a></li>
        </ul>
      </div>
      </div>
    </footer>
  );
}
