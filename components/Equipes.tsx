import { acompanhamentos, conteudosEquipe, treinamentos } from "@/lib/conteudo";
import { CtaFrente } from "./CtaFrente";
import { Foto } from "./Foto";
import { Abre, Surge } from "./Movimento";

/** Portas lado a lado: quanto mais tempo juntos, mais larga a porta. */
function Duracoes({ itens }: { itens: typeof treinamentos }) {
  return (
    <ul className="flex h-[clamp(11rem,22vw,20rem)] gap-2 lg:gap-3">
      {itens.map((d) => (
        <li key={d.valor} style={{ flexGrow: d.peso + 2.5 }} className="flex basis-0 flex-col justify-between bg-tinta p-3 text-papel transition-colors duration-500 hover:bg-magenta hover:text-tinta lg:p-5">
          <span className="titulo text-[clamp(3.2rem,7.6vw,7.5rem)] leading-[0.8]">{d.valor}</span>
          <span className="text-base font-medium lg:text-lg">{d.unidade}</span>
        </li>
      ))}
    </ul>
  );
}

export function Equipes() {
  return (
    <section id="equipes" className="overflow-clip bg-papel pt-[clamp(7rem,18vh,14rem)]">
      <div className="margem">
        <h3 className="letreiro text-[16.8vw]"><Abre ate={120}>Equipes</Abre></h3>
        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-x-[5vw] gap-y-14 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            <Surge>
              <p className="titulo max-w-[32ch] text-[clamp(1.9rem,3.2vw,3.4rem)] [font-weight:600]">Treinamento bom é o que ainda aparece na ligação de terça-feira.</p>
              <p className="mt-6 max-w-[56ch] text-lg leading-relaxed">Eu trabalho com quem vende e com quem lidera quem vende. O tamanho do projeto a gente decide pelo que o time precisa aprender.</p>
            </Surge>
            <Surge>
              <h4 className="mb-4 text-xl font-semibold">Treinamentos</h4>
              <Duracoes itens={treinamentos} />
            </Surge>
            <Surge>
              <h4 className="mb-4 text-xl font-semibold">Acompanhamento e curadoria</h4>
              <Duracoes itens={acompanhamentos} />
            </Surge>
            <Surge>
              <h4 className="mb-3 text-xl font-semibold">Desenvolvimento sob medida</h4>
              <p className="max-w-[56ch] text-lg leading-relaxed">Quando nenhum formato pronto serve, a gente desenha um. Na mesa entram {conteudosEquipe.slice(0, -1).join(", ")} e {conteudosEquipe.at(-1)}.</p>
            </Surge>
          </div>
          <div className="lg:col-span-5">
            <Foto nome="quadro" sizes="(min-width: 1024px) 38vw, 90vw" alt="Bianca Lolli de costas, escrevendo em um quadro branco durante um treinamento com a equipe" className="w-full object-cover grayscale lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)]" />
          </div>
        </div>
      </div>

      <div className="margem mt-[clamp(5rem,10vw,9rem)] bg-magenta py-[clamp(4rem,9vw,8rem)]">
        <Surge>
          <h4 className="titulo max-w-[20ch] text-[clamp(2.7rem,6.6vw,7rem)]">Um quer ligar. O outro quer mandar áudio. Os dois precisam vender juntos.</h4>
        </Surge>
        <Surge className="mt-10 grid gap-8 text-lg leading-relaxed lg:mt-14 lg:grid-cols-12 lg:text-xl lg:leading-relaxed">
          <p className="lg:col-span-5 lg:col-start-4">Equipe com várias gerações é onde eu mais gosto de trabalhar. Quem tem vinte anos de carteira e quem acabou de chegar têm muito a trocar, desde que alguém ajude os dois a se entenderem.</p>
          <p className="lg:col-span-4">Por isso comunicação, engajamento e liderança da Geração Z têm espaço próprio aqui. O novato que ninguém entende hoje pode ser quem segura a sua operação daqui a dois anos.</p>
        </Surge>
        <CtaFrente interesse="Equipes" tom="tinta" className="mt-12 lg:ml-[25%]">Quero preparar meu time</CtaFrente>
      </div>
    </section>
  );
}
