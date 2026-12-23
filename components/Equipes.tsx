import { acompanhamentos, conteudosEquipe, treinamentos } from "@/lib/conteudo";
import { CtaFrente } from "./CtaFrente";
import { Foto } from "./Foto";
import { Circulos } from "./Circulos";
import { Curva, Frase, Letreiro, Surge } from "./Movimento";

export function Equipes() {
  return (
    <section id="equipes" className="overflow-clip bg-papel pt-[clamp(7rem,18vh,14rem)]">
      <div className="margem">
        <h3><Letreiro className="text-[26vw]">Equipes</Letreiro></h3>
        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-x-[5vw] gap-y-14 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            <Surge>
              <p className="titulo max-w-[32ch] text-[clamp(1.6rem,2.56vw,2.72rem)] [font-weight:600]">Treinamento bom é o que ainda aparece na ligação de terça-feira.</p>
              <p className="mt-6 max-w-[56ch] text-lg leading-relaxed">Eu trabalho com quem vende e com quem lidera quem vende. O tamanho do projeto a gente decide pelo que o time precisa aprender.</p>
            </Surge>
            <Surge>
              <h4 className="mb-4 text-xl font-semibold">Treinamentos</h4>
              <Circulos itens={treinamentos} />
            </Surge>
            <Surge>
              <h4 className="mb-4 text-xl font-semibold">Acompanhamento e curadoria</h4>
              <Circulos itens={acompanhamentos} />
            </Surge>
            <Surge>
              <h4 className="mb-3 text-xl font-semibold">Desenvolvimento sob medida</h4>
              <p className="max-w-[56ch] text-lg leading-relaxed">Quando nenhum formato pronto serve, a gente desenha um. Na mesa entram {conteudosEquipe.slice(0, -1).join(", ")} e {conteudosEquipe.at(-1)}.</p>
            </Surge>
          </div>
          <div className="lg:col-span-5">
            <Foto nome="quadro" sizes="(min-width: 1024px) 38vw, 90vw" alt="Bianca Lolli de costas, escrevendo em um quadro branco durante um treinamento com a equipe" className="arco w-full object-cover grayscale lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)]" />
          </div>
        </div>
      </div>

      <div className="mt-[clamp(4rem,8vw,7rem)] bg-magenta">
        <Curva de="papel" />
        <div className="margem pb-[clamp(3rem,7vw,6rem)] pt-[clamp(1rem,3vw,3rem)]">
          <h4 className="titulo max-w-[20ch] text-[clamp(2.27rem,5.28vw,5.6rem)]"><Frase>Um quer ligar. O outro quer mandar áudio. Os dois precisam vender juntos.</Frase></h4>
        <Surge className="mt-10 grid gap-8 text-lg leading-relaxed lg:mt-14 lg:grid-cols-12 lg:text-xl lg:leading-relaxed">
          <p className="lg:col-span-5 lg:col-start-4">Equipe com várias gerações é onde eu mais gosto de trabalhar. Quem tem vinte anos de carteira e quem acabou de chegar têm muito a trocar, desde que alguém ajude os dois a se entenderem.</p>
          <p className="lg:col-span-4">Por isso comunicação, engajamento e liderança da Geração Z têm espaço próprio aqui. O novato que ninguém entende hoje pode ser quem segura a sua operação daqui a dois anos.</p>
        </Surge>
        <CtaFrente interesse="Equipes" tom="tinta" className="mt-12 lg:ml-[25%]">Quero preparar meu time</CtaFrente>
        </div>
      </div>
    </section>
  );
}
