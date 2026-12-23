import { Curva, Fita, Frase, Surge } from "./Movimento";

export function Manifesto() {
  return (
    <section id="manifesto" className="overflow-x-clip bg-papel pb-[clamp(3rem,8vh,6rem)]">
      <Curva de="magenta" />
      <Fita desenho="onda" fita="tinta" letra="papel" texto="escolher com quem falar, chamar, escutar, propor, voltar, " className="-mt-[clamp(3rem,10vh,7rem)]" />
      <div className="margem pt-[clamp(3rem,8vh,6rem)]">
      <h2 className="titulo max-w-[17ch] text-[clamp(2.52rem,6.72vw,7.2rem)]"><Frase>Eu acredito em vendas que sabem onde querem chegar.</Frase></h2>
      <div className="mt-[clamp(3rem,9vw,8rem)] grid gap-x-[6vw] gap-y-12 lg:grid-cols-12">
        <Surge className="space-y-6 text-lg leading-relaxed lg:col-span-5 lg:col-start-3 lg:text-xl lg:leading-relaxed">
          <p>Tem time que bate a meta em março e não sabe explicar por quê. Em abril, ninguém consegue repetir. Quando eu pergunto o que mudou, a resposta costuma ser um silêncio comprido.</p>
          <p>Vender tem ordem. Alguém escolhe com quem falar, alguém chama, alguém escuta, alguém propõe, alguém volta. Quando uma dessas partes fica no improviso, o cliente percebe antes do gestor.</p>
        </Surge>
        <Surge atraso={0.12} className="space-y-6 text-lg leading-relaxed lg:col-span-5 lg:mt-32 lg:text-xl lg:leading-relaxed">
          <p>Vendedor precisa de repertório, de treino e de alguém que ouça a ligação junto. E líder que só aparece para cobrar número no fim do mês chegou atrasado na conversa.</p>
          <p>Por isso eu começo entendendo. Depois preparo as pessoas, caminho com a liderança e deixo de pé uma operação que anda na segunda-feira chuvosa, sem depender de um herói.</p>
        </Surge>
      </div>
      <Surge className="mt-[clamp(4rem,10vw,9rem)] lg:pl-[calc(50%-1vw)]">
        <p className="titulo max-w-[19ch] text-[clamp(1.76rem,3.52vw,3.68rem)]">Motivação dura até a primeira objeção. Preparo dura o mês inteiro.</p>
      </Surge>
      </div>
    </section>
  );
}
