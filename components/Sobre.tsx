import { Foto } from "./Foto";
import { Curva, Frase, Letreiro, Surge } from "./Movimento";

const projetos = [
  { nome: "Mundo Comercial", papel: "Criadora", url: "https://mundocomercial.com.br" },
  { nome: "B.IA", papel: "Criadora", url: "https://biadevendas.com.br" },
  { nome: "Outframe.dev", papel: "Sócia", url: "https://www.outframe.dev" },
];

export function Sobre() {
  return (
    <section id="sobre" className="overflow-clip bg-papel">
      <Curva de="tinta" />
      <div className="grid lg:grid-cols-2">
        <Foto nome="sorriso" sizes="(min-width: 1024px) 50vw, 100vw" alt="Bianca Lolli sorrindo, de óculos de oncinha e colete preto, em um escritório" className="aspect-[4/5] w-full object-cover object-top rounded-tr-[70vw] lg:sticky lg:top-[7svh] lg:aspect-auto lg:h-[93svh] lg:rounded-tr-[50vw]" />
        <div className="margem py-[clamp(4rem,12vh,8rem)] lg:pl-[5vw]">
          <h2 className="titulo text-[clamp(2.44rem,4.72vw,5.12rem)]"><Frase>13 anos de mercado comercial. E muita coisa aprendida na prática.</Frase></h2>
          <Surge className="mt-12 max-w-[54ch] space-y-6 text-lg leading-relaxed">
            <p>Eu tinha três anos quando meus pais trocaram a carteira assinada por uma vidraçaria. Sem sistema, sem WhatsApp, tudo no caderno. Cresci vendo erro caro e acerto que salvava o mês.</p>
            <p>Depois fui eu. Vendi brigadeiro, ovo de Páscoa, colchão, procedimento estético. Empreendi na pandemia, quando o mundo parou. Fui BDR, fui SDR, liderei time. Em cada lugar ouvi um tipo diferente de não, e fui guardando.</p>
            <p>Hoje me chamam de Diva da Prospecção. Meu nome é Bianca Lolli, e o que eu faço é ajudar empresas, equipes e lideranças a vender com mais consciência do que estão fazendo.</p>
          </Surge>
          <Surge className="mt-14 flex aspect-square w-full max-w-[38rem] flex-col items-center justify-center rounded-full bg-tinta p-[12%] text-center text-papel">
            <p className="max-w-[22ch] text-base lg:text-lg">Em 2025, só com prospecção ativa, foram mais de</p>
            <p className="my-5 text-[clamp(2.9rem,5.8vw,6.6rem)] text-magenta"><Letreiro>R$ 800 mil</Letreiro></p>
            <p className="max-w-[30ch] text-base text-papel/85 lg:text-lg">em faturamento. Outbound mesmo: escolher com quem falar, chamar, ouvir e voltar.</p>
          </Surge>
          <Surge className="mt-14">
            <h3 className="text-xl font-semibold">O que eu criei e onde eu estou</h3>
            <ul className="mt-5">
              {projetos.map((p) => (
                <li key={p.nome} className="border-t-2 border-tinta last:border-b-2">
                  <a href={p.url} target="_blank" rel="noopener" className="flex items-baseline justify-between gap-4 py-4 transition-[padding] duration-500 ease-porta hover:pl-3">
                    <span className="titulo text-[clamp(1.68rem,2.72vw,2.88rem)]">{p.nome}</span><span className="text-lg">{p.papel}</span>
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
