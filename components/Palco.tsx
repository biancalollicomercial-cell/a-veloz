import { temasPalco } from "@/lib/conteudo";
import { CtaFrente } from "./CtaFrente";
import { Foto } from "./Foto";
import { Abre, Surge } from "./Movimento";

export function Palco() {
  return (
    <section id="palco" className="overflow-clip bg-tinta pb-[clamp(6rem,14vh,10rem)] pt-[clamp(6rem,14vh,10rem)] text-papel">
      <div className="relative">
        <div className="margem"><h3 className="letreiro text-[17.4vw]"><Abre ate={150}>Palco</Abre></h3></div>
        <div className="margem mt-[clamp(2.5rem,5vw,5rem)] grid items-start gap-x-[5vw] gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Foto nome="palco" sizes="(min-width: 1024px) 38vw, 90vw" alt="Bianca Lolli falando ao microfone diante de uma plateia" className="w-full object-cover grayscale lg:h-[92svh] lg:object-[45%_30%]" />
          </div>
          <div className="lg:col-span-7">
            <Surge>
              <p className="titulo max-w-[34ch] text-[clamp(1.9rem,3.2vw,3.4rem)] [font-weight:600]">Eu não subo para animar plateia. Subo para contar o que acontece quando o cliente diz não.</p>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-papel/80">Palestras e workshops para empresas, eventos, convenções e encontros profissionais. Presencial ou online.</p>
            </Surge>
            <Surge>
              <dl className="mt-12 grid gap-8 sm:grid-cols-2">
                <div>
                  <dt className="text-xl font-semibold">Palestra</dt>
                  <dd className="titulo mt-2 text-[clamp(2.4rem,4.6vw,4.6rem)]">60 ou 90 minutos</dd>
                </div>
                <div>
                  <dt className="text-xl font-semibold">Workshop</dt>
                  <dd className="titulo mt-2 text-[clamp(2.4rem,4.6vw,4.6rem)]">2, 3 ou 6 horas</dd>
                </div>
              </dl>
            </Surge>
          </div>
        </div>
      </div>

      <div className="margem mt-[clamp(5rem,9vw,9rem)]">
        <h4 className="text-xl font-semibold">Sobre o que eu falo</h4>
        <ul className="mt-6">
          {temasPalco.map((t) => (
            <li key={t} className="group border-t border-papel/25 last:border-b">
              <span className="titulo block py-3 text-[clamp(1.95rem,5.2vw,5.4rem)] transition-[font-stretch,color] duration-500 ease-porta group-hover:text-magenta lg:whitespace-nowrap lg:py-2 lg:group-hover:[font-stretch:84%]">{t}</span>
            </li>
          ))}
        </ul>
        <CtaFrente interesse="Palco" className="mt-14">Quero a Bianca no meu evento</CtaFrente>
      </div>
    </section>
  );
}
