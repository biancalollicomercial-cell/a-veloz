import { Foto } from "./Foto";
import { Abre, Surge } from "./Movimento";

const projetos = [
  { nome: "Mundo Comercial", papel: "Criadora", url: "https://mundocomercial.com.br" },
  { nome: "B.IA", papel: "Criadora", url: "https://biadevendas.com.br" },
  { nome: "Outframe.dev", papel: "Sócia", url: "https://www.outframe.dev" },
];

export function Sobre() {
  return (
    <section id="sobre" className="overflow-clip bg-papel">
      <div className="grid lg:grid-cols-2">
        <Foto nome="sorriso" sizes="(min-width: 1024px) 50vw, 100vw" alt="Bianca Lolli sorrindo, de óculos de oncinha e colete preto, em um escritório" className="aspect-[4/5] w-full object-cover object-top lg:sticky lg:top-0 lg:aspect-auto lg:h-svh" />
        <div className="margem py-[clamp(4rem,12vh,8rem)] lg:pl-[5vw]">
          <Surge><h2 className="titulo text-[clamp(2.9rem,5.9vw,6.4rem)]">13 anos de mercado comercial. E muita coisa aprendida na prática.</h2></Surge>
          <Surge className="mt-12 max-w-[54ch] space-y-6 text-lg leading-relaxed">
            <p>Eu tinha três anos quando meus pais trocaram a carteira assinada por uma vidraçaria. Sem sistema, sem WhatsApp, tudo no caderno. Cresci vendo erro caro e acerto que salvava o mês.</p>
            <p>Depois fui eu. Vendi brigadeiro, ovo de Páscoa, colchão, procedimento estético. Empreendi na pandemia, quando o mundo parou. Fui BDR, fui SDR, liderei time. Em cada lugar ouvi um tipo diferente de não, e fui guardando.</p>
            <p>Hoje me chamam de Diva da Prospecção. Meu nome é Bianca Lolli, e o que eu faço é ajudar empresas, equipes e lideranças a vender com mais consciência do que estão fazendo.</p>
          </Surge>
          <Surge className="mt-14 bg-tinta p-7 text-papel lg:p-10">
            <p className="text-lg">Em 2025, só com prospecção ativa, foram mais de</p>
            <p className="letreiro my-6 text-[clamp(4.4rem,7.6vw,8.6rem)] text-magenta"><Abre ate={66}>R$ 800 mil</Abre></p>
            <p className="max-w-[36ch] text-lg text-papel/85">em faturamento. Outbound mesmo: escolher com quem falar, chamar, ouvir e voltar.</p>
          </Surge>
          <Surge className="mt-14">
            <h3 className="text-xl font-semibold">O que eu criei e onde eu estou</h3>
            <ul className="mt-5">
              {projetos.map((p) => (
                <li key={p.nome} className="border-t-2 border-tinta last:border-b-2">
                  <a href={p.url} target="_blank" rel="noopener" className="flex items-baseline justify-between gap-4 py-4 transition-[padding] duration-500 ease-porta hover:pl-3">
                    <span className="titulo text-[clamp(2rem,3.4vw,3.6rem)]">{p.nome}</span><span className="text-lg">{p.papel}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Surge>
        </div>
      </div>
    </section>
  );
}
