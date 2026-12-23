export const metadata = { title: "Porta errada | Diva da Prospecção", robots: { index: false } };
export default function NaoEncontrada() {
  return (
    <main className="margem flex min-h-svh flex-col items-start justify-center gap-8 bg-magenta">
      <h1 className="titulo max-w-[12ch] text-[clamp(3.5rem,11vw,10rem)]">Bateu na porta errada.</h1>
      <p className="max-w-[40ch] text-xl">Acontece. Eu já bati em muitas. A certa é por aqui.</p>
      <a className="acao" data-tom="tinta" href="/">Voltar para a entrada</a>
    </main>
  );
}
