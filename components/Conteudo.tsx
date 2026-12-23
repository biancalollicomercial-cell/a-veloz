import { publicacoes, site } from "@/lib/site";
import { Foto } from "./Foto";
import { Surge } from "./Movimento";

const sites = [
  { nome: "biadevendas.com.br", url: "https://biadevendas.com.br" },
  { nome: "mundocomercial.com.br", url: "https://mundocomercial.com.br" },
  { nome: "livraria.mundocomercial.com.br", url: "https://livraria.mundocomercial.com.br" },
];

export function Conteudo() {
  return (
    <section id="conteudo" className="bg-tinta py-[clamp(6rem,14vh,10rem)] text-papel">
      <div className="margem grid gap-x-[5vw] gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Surge>
            <h2 className="titulo max-w-[12ch] text-[clamp(3rem,6.4vw,7rem)]">A conversa continua fora daqui.</h2>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-papel/80">Vídeo, bastidor, história de porta fechada e o que aprendi com ela. Escolha onde você gosta de ficar.</p>
          </Surge>
          <Surge className="mt-12 max-w-[26rem]">
            <Foto nome="retrato" sizes="(min-width: 1024px) 26rem, 90vw" alt="Retrato de Bianca Lolli sorrindo, de óculos de oncinha e camiseta preta" className="aspect-[4/5] w-full object-cover object-top" />
          </Surge>
        </div>
        <div className="lg:col-span-7">
          <ul>
            {site.canais.map((c) => (
              <li key={c.nome} className="border-t border-papel/30 last:border-b">
                <a href={c.url} target="_blank" rel="noopener" className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 hover:text-magenta">
                  <span className="titulo text-[clamp(3rem,7.6vw,8rem)] transition-[font-stretch] duration-600 ease-porta lg:group-hover:[font-stretch:105%]">{c.nome}</span>
                  <span className="text-lg">{c.usuario}</span>
                </a>
              </li>
            ))}
          </ul>

          {publicacoes.length > 0 && (
            <div className="mt-16">
              <h3 className="text-xl font-semibold">Vídeos, entrevistas e materiais</h3>
              <ul className="mt-5">
                {publicacoes.map((p) => (
                  <li key={p.url} className="border-t border-papel/30">
                    <a href={p.url} target="_blank" rel="noopener" className="grid gap-1 py-5 hover:text-magenta sm:grid-cols-[8rem_1fr_auto] sm:gap-6">
                      <span>{p.tipo}</span><span className="text-xl font-semibold">{p.titulo}</span><span>{p.onde}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Surge className="mt-16">
            <h3 className="text-xl font-semibold">Meus sites</h3>
            <ul className="mt-4 space-y-1">
              {sites.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="inline-block py-1.5 text-lg underline decoration-magenta decoration-2 underline-offset-[6px] hover:text-magenta lg:text-2xl">{s.nome}</a></li>
              ))}
            </ul>
          </Surge>
        </div>
      </div>
    </section>
  );
}
