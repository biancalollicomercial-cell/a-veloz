import { CtaFrente } from "./CtaFrente";
import { Foto } from "./Foto";
import { Temas } from "./Temas";
import { Curva, Flutua, Letreiro, Surge } from "./Movimento";

export function Palco() {
  return (
    <section id="palco" className="overflow-clip bg-tinta pb-[clamp(4rem,10vh,8rem)] text-papel">
      <Curva de="magenta" />
      <div className="relative">
        <div className="margem"><h3><Letreiro className="text-[35vw]">Palco</Letreiro></h3></div>
        <div className="margem mt-[clamp(2.5rem,5vw,5rem)] grid items-center gap-x-[5vw] gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Flutua forca={50} className="lg:-ml-[9vw] lg:w-[46vw]"><Foto nome="palco" sizes="(min-width: 1024px) 38vw, 90vw" alt="Bianca Lolli falando ao microfone diante de uma plateia" className="aspect-square w-full rounded-full object-cover object-[50%_18%] grayscale" /></Flutua>
          </div>
          <div className="lg:col-span-7">
            <Surge>
              <p className="titulo max-w-[34ch] text-[clamp(1.6rem,2.56vw,2.72rem)] [font-weight:600]">Eu não subo para animar plateia. Subo para contar o que acontece quando o cliente diz não.</p>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-papel/80">Palestras e workshops para empresas, eventos, convenções e encontros profissionais. Presencial ou online.</p>
            </Surge>
            <Surge>
              <dl className="mt-12 grid gap-8 sm:grid-cols-2">
                <div>
                  <dt className="text-xl font-semibold">Palestra</dt>
                  <dd className="titulo mt-2 text-[clamp(2.02rem,3.68vw,3.68rem)]">60 ou 90 minutos</dd>
                </div>
                <div>
                  <dt className="text-xl font-semibold">Workshop</dt>
                  <dd className="titulo mt-2 text-[clamp(2.02rem,3.68vw,3.68rem)]">2, 3 ou 6 horas</dd>
                </div>
              </dl>
            </Surge>
          </div>
        </div>
      </div>

      <div className="margem mt-[clamp(5rem,9vw,9rem)]">
        <h4 className="text-center text-xl font-semibold">Sobre o que eu falo</h4>
        <Temas />
        <CtaFrente interesse="Palco" className="mt-14 text-center">Quero a Bianca no meu evento</CtaFrente>
      </div>
    </section>
  );
}
