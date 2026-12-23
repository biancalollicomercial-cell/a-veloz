"use client";
import { useEffect, useState, type FormEvent } from "react";
import { interesses, type Interesse } from "@/lib/conteudo";
import { linkConversa, site } from "@/lib/site";
import { Curva, Frase } from "./Movimento";

const campos = [
  { id: "nome", rotulo: "Nome", tipo: "text", auto: "name", obrigatorio: true },
  { id: "empresa", rotulo: "Empresa", tipo: "text", auto: "organization", obrigatorio: false },
  { id: "email", rotulo: "E-mail", tipo: "email", auto: "email", obrigatorio: true },
  { id: "whatsapp", rotulo: "WhatsApp", tipo: "tel", auto: "tel", obrigatorio: true },
] as const;

type Estado = { fase: "inicio" } | { fase: "pronto"; texto: string; copiado: boolean };

export function Contato() {
  const [interesse, setInteresse] = useState<Interesse>("Estratégia");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<Estado>({ fase: "inicio" });
  const temWhats = Boolean(site.whatsapp);

  useEffect(() => {
    const ouvir = (e: Event) => setInteresse((e as CustomEvent<Interesse>).detail);
    window.addEventListener("interesse", ouvir);
    return () => window.removeEventListener("interesse", ouvir);
  }, []);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = (k: string) => String(new FormData(form).get(k) ?? "").trim();
    const novos: Record<string, string> = {};
    if (!v("nome")) novos.nome = "Me conta seu nome.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) novos.email = "Confere o e-mail, faltou alguma parte.";
    if (v("whatsapp").replace(/\D/g, "").length < 10) novos.whatsapp = "Preciso do número com DDD.";
    if (!v("mensagem")) novos.mensagem = "Escreve uma linha que seja.";
    setErros(novos);
    const primeiro = Object.keys(novos)[0];
    if (primeiro) return (form.elements.namedItem(primeiro) as HTMLElement).focus();

    const texto = [
      `Oi, Bianca! Aqui é ${v("nome")}${v("empresa") ? `, da ${v("empresa")}` : ""}.`,
      `Quero conversar sobre ${interesse}.`, "", v("mensagem"), "", `E-mail: ${v("email")}`, `WhatsApp: ${v("whatsapp")}`,
    ].join("\n");
    // Abre a janela antes de qualquer espera, senão o navegador bloqueia.
    window.open(linkConversa(texto), "_blank", "noopener");
    const copiado = await navigator.clipboard?.writeText(texto).then(() => true, () => false) ?? false;
    setEstado({ fase: "pronto", texto, copiado });
  }

  return (
    <section id="contato" className="overflow-x-clip bg-magenta text-tinta">
      <Curva de="tinta" />
      <div className="margem pb-[clamp(4rem,10vh,8rem)] pt-[clamp(1rem,4vh,3rem)]">
      <h2 className="titulo max-w-[16ch] text-[clamp(2.69rem,7.52vw,8rem)]"><Frase>Seu comercial está pronto para o próximo nível?</Frase></h2>
      <div className="mt-[clamp(3rem,7vw,7rem)] grid gap-x-[6vw] gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="max-w-[40ch] text-pretty text-lg leading-relaxed lg:text-xl lg:leading-relaxed">Se você procura desenvolvimento comercial, treinamento para sua equipe, direcionamento estratégico ou uma profissional para compartilhar conhecimento no seu evento, vamos conversar.</p>
          <a href={linkConversa()} target="_blank" rel="noopener" className="acao mt-8 text-lg" data-tom="tinta">{temWhats ? "Chamar no WhatsApp" : "Chamar no Instagram"}</a>
        </div>

        {estado.fase === "pronto" ? (
          <div role="status" className="lg:col-span-8">
            <p className="titulo text-[clamp(2.02rem,4vw,4rem)]">Falta só apertar enviar.</p>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">
              {temWhats ? "Abri o WhatsApp com a sua mensagem escrita." : estado.copiado ? "Abri o meu direct no Instagram e copiei a sua mensagem. É só colar lá." : "Abri o meu direct no Instagram. Copie o texto abaixo e cole lá."} Se a janela não abriu, use o botão.
            </p>
            <pre className="mt-6 max-w-[60ch] whitespace-pre-wrap rounded-[2rem] rounded-bl-none border-2 border-tinta p-5 font-[inherit] text-base">{estado.texto}</pre>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="acao" data-tom="tinta" href={linkConversa(estado.texto)} target="_blank" rel="noopener">Abrir a conversa</a>
              <button type="button" className="acao" data-tom="linha" onClick={() => setEstado({ fase: "inicio" })}>Escrever outra</button>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={enviar} className="lg:col-span-8">
            <fieldset>
              <legend className="text-xl font-semibold">Em qual porta você quer bater?</legend>
              <div className="mt-4 grid grid-cols-3 gap-2 lg:gap-3">
                {interesses.map((n) => (
                  <label key={n} className="titulo relative arco flex h-40 cursor-pointer items-end justify-center border-2 border-tinta p-3 pb-5 text-[clamp(1.05rem,2.56vw,2.4rem)] transition-[background-color,color,transform] duration-400 hover:-translate-y-2 has-checked:-translate-y-2 hover:bg-tinta/10 has-checked:bg-tinta has-checked:text-papel has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-tinta lg:h-64 lg:pb-8">
                    <input type="radio" name="interesse" value={n} checked={interesse === n} onChange={() => setInteresse(n)} className="sr-only" />
                    {n}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {campos.map((c) => (
                <div key={c.id}>
                  <label htmlFor={c.id} className="font-semibold">{c.rotulo}{!c.obrigatorio && " (se tiver)"}</label>
                  <input id={c.id} name={c.id} type={c.tipo} autoComplete={c.auto} required={c.obrigatorio} aria-invalid={Boolean(erros[c.id])} aria-describedby={erros[c.id] ? `${c.id}-erro` : undefined} className="campo" />
                  {erros[c.id] && <p id={`${c.id}-erro`} className="mt-2 font-medium">{erros[c.id]}</p>}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="mensagem" className="font-semibold">Mensagem</label>
                <textarea id="mensagem" name="mensagem" rows={3} required aria-invalid={Boolean(erros.mensagem)} aria-describedby={erros.mensagem ? "mensagem-erro" : undefined} className="campo resize-y" />
                {erros.mensagem && <p id="mensagem-erro" className="mt-2 font-medium">{erros.mensagem}</p>}
              </div>
            </div>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <button type="submit" className="acao text-lg" data-tom="tinta">Bater na porta</button>
              <p className="max-w-[36ch] text-base leading-snug">{temWhats ? "Abre o WhatsApp com a mensagem escrita. Nada fica guardado neste site." : "Abre o meu direct no Instagram com a mensagem copiada. Nada fica guardado neste site."}</p>
            </div>
          </form>
        )}
      </div>
      </div>
    </section>
  );
}
