import { Topo } from "@/components/Topo";
import { Hero } from "@/components/Hero";
import { Soleira } from "@/components/Soleira";
import { Manifesto } from "@/components/Manifesto";
import { Portas } from "@/components/Portas";
import { Estrategia } from "@/components/Estrategia";
import { Equipes } from "@/components/Equipes";
import { Palco } from "@/components/Palco";
import { Metodo } from "@/components/Metodo";
import { Processo } from "@/components/Processo";
import { Sobre } from "@/components/Sobre";
import { Conteudo } from "@/components/Conteudo";
import { Contato } from "@/components/Contato";
import { Rodape } from "@/components/Rodape";

export default function Pagina() {
  return (
    <>
      <a href="#conteudo-principal" className="acao fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0" data-tom="magenta">Pular para o conteúdo</a>
      <Topo />
      <main id="conteudo-principal">
        <Hero />
        <Soleira />
        <Manifesto />
        <Portas />
        <Estrategia />
        <Equipes />
        <Palco />
        <Metodo />
        <Processo />
        <Sobre />
        <Conteudo />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}
