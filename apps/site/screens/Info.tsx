"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Eye, EyeOff, Lock, Quote } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AccordionItem, Banner, Button, Float, Logo, Mascot, Reveal, SpeedStripes, StripeField, cn, ease } from "@ds/components";
import { PREVIEW_PASSWORD, channels, faq, institutional, kpis, pillars, testimonials, timeline } from "../data";
import { Container, Crumbs, S } from "../Shell";
import { useSite } from "../store";

const field =
  "w-full rounded-sm bg-surface-base px-3 text-[16px] ring-1 ring-inset ring-border-field focus:outline-none focus:ring-2 focus:ring-brand-wine aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-status-danger";
function RevealLi({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.li className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.42, ease, delay }}>
      {children}
    </motion.li>
  );
}

const card = "rounded-lg bg-surface-base shadow-1 ring-1 ring-inset ring-border-divider";

/* ====================== Sobre ====================== */
export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-wine text-text-on-brand">
        <StripeField className="opacity-20" />
        <Container className="relative grid items-center gap-8 py-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Crumbs items={[["Início", ""], ["Sobre"]]} />
            <h1 className="mt-4 font-display-italic text-[46px] font-black leading-[50px]">A loja do bairro que aprendeu a correr</h1>
            <p className="mt-4 max-w-[52ch] text-[18px] text-text-on-brand/90">
              Tudo começou com uma porta aberta cedo e um caderno de fiado. Hoje a lista chega pelo site, o separador escolhe a fruta como escolheria para casa e o entregador sai da própria loja.
            </p>
          </div>
          <div className="flex justify-center"><Float amount={6}><Mascot pose="orgulhoso" size={260} /></Float></div>
        </Container>
      </section>

      <Container className="py-14">
        <Reveal>
          <h2 className="font-display-italic text-[32px] font-black">O que a gente não abre mão</h2>
        </Reveal>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <RevealLi key={p.title} delay={i * 0.06} className={cn(card, "h-full p-6")}>
                <p.icon className="size-8 text-brand-red" aria-hidden />
                <h3 className="mt-3 text-[19px] font-extrabold">{p.title}</h3>
                <p className="mt-1.5 text-[15px] text-text-secondary">{p.text}</p>
              </RevealLi>
          ))}
        </ul>

        <section aria-labelledby="historia" className="mt-16">
          <h2 id="historia" className="font-display-italic text-[32px] font-black">Nossa história, em quatro passos</h2>
          <ol className="relative mt-8 grid gap-6 md:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-[15px] hidden h-1 rounded-pill bg-brand-yellow md:block" />
            {timeline.map(([t, d], i) => (
              <RevealLi key={t} delay={i * 0.08} className="relative">
                  <span aria-hidden className="relative z-10 flex size-8 items-center justify-center rounded-pill bg-brand-red font-display-italic text-[15px] font-black text-text-on-brand">{i + 1}</span>
                  <h3 className="mt-3 text-[19px] font-extrabold">{t}</h3>
                  <p className="mt-1 text-[15px] text-text-secondary">{d}</p>
                </RevealLi>
            ))}
          </ol>
        </section>

        <section aria-labelledby="numeros" className="mt-16 rounded-xl bg-brand-yellow p-8">
          <h2 id="numeros" className="sr-only">Em números</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((k) => (
              <li key={k.label} className="flex items-center gap-3">
                <k.icon className="size-8 shrink-0" aria-hidden />
                <p><span className="block font-display-italic text-[24px] font-black">{k.value}</span><span className="text-[15px]">{k.label}</span></p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="clientes" className="mt-16">
          <h2 id="clientes" className="font-display-italic text-[32px] font-black">Quem compra, conta</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <RevealLi key={t.name} delay={i * 0.06} className={cn(card, "h-full p-6")}>
                  <Quote className="size-7 text-brand-red" aria-hidden />
                  <p className="mt-3 text-[17px] leading-7">{t.text}</p>
                  <p className="mt-4 text-[15px] font-extrabold">{t.name} <span className="font-normal text-text-secondary">· {t.district}</span></p>
                </RevealLi>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-text-secondary">Textos de exemplo para o protótipo. A história e os depoimentos reais entram depois, com a loja.</p>
        </section>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-xl bg-surface-base p-10 text-center shadow-1 ring-1 ring-inset ring-border-divider">
          <SpeedStripes size={40} animate />
          <h2 className="font-display-italic text-[30px] font-black">Bora fazer a compra?</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={`${S}/#ofertas`}><Button size="lg">Ver ofertas da semana</Button></Link>
            <Link href={`${S}/contato`}><Button size="lg" variant="secondary">Falar com a gente</Button></Link>
          </div>
        </div>
      </Container>
    </>
  );
}

/* ====================== Contato ====================== */
const subjects = ["Dúvida sobre um pedido", "Entrega", "Troca ou devolução", "Plano mensal", "Outro assunto"];

export function ContactPage() {
  const { state } = useSite();
  const [form, setForm] = useState({ name: state.user?.name ?? "", email: state.user?.email ?? "", subject: "", order: "", msg: "" });
  const [errs, setErrs] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const up = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value });
    setErrs({ ...errs, [k]: undefined });
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const x: typeof errs = {};
    if (form.name.trim().length < 2) x.name = "Diga como podemos chamar você.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) x.email = "Confira o e-mail. Ele precisa ter @ e um domínio.";
    if (!form.subject) x.subject = "Escolha o assunto.";
    if (form.msg.trim().length < 10) x.msg = "Conte um pouco mais, pelo menos 10 letras.";
    setErrs(x);
    if (Object.keys(x).length) {
      document.getElementById(`ct-${Object.keys(x)[0]}`)?.focus();
      return;
    }
    setFailed(false);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (state.demo === "erro") return setFailed(true);
      setSent(true);
    }, 1000);
  };
  const Err = ({ k }: { k: keyof typeof form }) => (errs[k] ? <p id={`ct-${k}-msg`} className="mt-1 text-[14px] font-bold text-text-danger">{errs[k]}</p> : null);

  return (
    <Container>
      <Crumbs items={[["Início", ""], ["Contato"]]} />
      <h1 className="mt-3 font-display-italic text-[36px] font-black">Fale com a gente</h1>
      <p className="mt-1 max-w-[60ch] text-[17px] text-text-secondary">Do jeito que preferir. Se for sobre um pedido em andamento, o chat do pedido em Minha conta é o caminho mais rápido.</p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div className={cn(card, "p-6 md:p-8")}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease }} className="flex flex-col items-center py-6 text-center" role="status">
                <Mascot pose="pode-confiar" size={170} />
                <h2 className="mt-3 font-display-italic text-[28px] font-black">Mensagem recebida!</h2>
                <p className="mt-2 max-w-[44ch] text-[16px] text-text-secondary">Respondemos no e-mail <strong className="text-text-primary">{form.email}</strong> em horário comercial.</p>
                <Button variant="secondary" className="mt-6" onClick={() => { setSent(false); setForm({ ...form, subject: "", order: "", msg: "" }); }}>Mandar outra mensagem</Button>
              </motion.div>
            ) : (
              <motion.form key="f" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {failed && <Banner tone="danger" title="Não conseguimos enviar." className="mb-5">Sua mensagem continua aqui. Tente de novo em alguns segundos.</Banner>}
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className="text-[15px] font-bold">Nome</label>
                    <input id="ct-name" value={form.name} onChange={up("name")} aria-invalid={!!errs.name} aria-describedby="ct-name-msg" className={cn(field, "mt-1.5 h-12")} autoComplete="name" />
                    <Err k="name" />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="text-[15px] font-bold">E-mail</label>
                    <input id="ct-email" type="email" value={form.email} onChange={up("email")} aria-invalid={!!errs.email} aria-describedby="ct-email-msg" className={cn(field, "mt-1.5 h-12")} autoComplete="email" />
                    <Err k="email" />
                  </div>
                  <div>
                    <label htmlFor="ct-subject" className="text-[15px] font-bold">Assunto</label>
                    <select id="ct-subject" value={form.subject} onChange={up("subject")} aria-invalid={!!errs.subject} aria-describedby="ct-subject-msg" className={cn(field, "mt-1.5 h-12")}>
                      <option value="">Escolha</option>
                      {subjects.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <Err k="subject" />
                  </div>
                  <div>
                    <label htmlFor="ct-order" className="text-[15px] font-bold">Número do pedido <span className="font-normal text-text-secondary">(se tiver)</span></label>
                    <input id="ct-order" inputMode="numeric" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value.replace(/\D/g, "").slice(0, 6) })} placeholder="Ex.: 4827" className={cn(field, "mt-1.5 h-12")} />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="ct-msg" className="text-[15px] font-bold">Mensagem</label>
                    <textarea id="ct-msg" rows={5} value={form.msg} onChange={up("msg")} aria-invalid={!!errs.msg} aria-describedby="ct-msg-msg" className={cn(field, "mt-1.5 py-3")} />
                    <Err k="msg" />
                  </div>
                </div>
                <Button type="submit" size="lg" className="mt-6" loading={sending} loadingLabel="Enviando...">Enviar mensagem</Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <aside className="flex flex-col gap-4">
          {channels.map((c) => (
            <div key={c.label} className={cn(card, "flex items-start gap-3 p-5")}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-surface-brand"><c.icon className="size-5 text-brand-wine" aria-hidden /></span>
              <div>
                <p className="text-[14px] font-bold text-text-secondary">{c.label}</p>
                <p className="text-[17px] font-extrabold">{c.value}</p>
                <p className="text-[14px] text-text-secondary">{c.detail}</p>
              </div>
            </div>
          ))}
          <p className="text-[13px] text-text-secondary">Telefone, endereço e e-mail são fictícios.</p>
        </aside>
      </div>

      <section aria-labelledby="faq" className="mt-14 max-w-[820px]">
        <h2 id="faq" className="font-display-italic text-[28px] font-black">Perguntas frequentes</h2>
        <div className={cn(card, "mt-4 px-5")}>{faq.map(([q, a], i) => <AccordionItem key={q} title={q} defaultOpen={i === 0}>{a}</AccordionItem>)}</div>
      </section>
    </Container>
  );
}

/* ====================== Institucional ====================== */
export function InstitutionalPage() {
  const [active, setActive] = useState(institutional[0].id);
  useEffect(() => {
    const els = institutional.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-180px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const hash = location.hash.slice(1);
    if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 80);
    return () => io.disconnect();
  }, []);
  return (
    <Container>
      <Crumbs items={[["Início", ""], ["Institucional"]]} />
      <h1 className="mt-3 font-display-italic text-[36px] font-black">Institucional</h1>
      <p className="mt-1 text-[17px] text-text-secondary">As regras da casa, sem letra miúda.</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Seções" className="lg:sticky lg:top-44">
          <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
            {institutional.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} className={cn("block whitespace-nowrap rounded-md px-3 py-2 text-[15px] font-bold", active === s.id ? "bg-surface-brand text-brand-wine" : "hover:bg-surface-sunken")}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-5">
          {institutional.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className={cn(card, "scroll-mt-44 p-6")}>
              <h2 id={`${s.id}-t`} className="text-[22px] font-extrabold">{s.title}</h2>
              {s.body.map((p) => <p key={p} className="mt-2 text-[16px] leading-7 text-text-secondary">{p}</p>)}
            </section>
          ))}
          <p className="text-[13px] text-text-secondary">Textos de exemplo. A versão final passa pela loja e pelo jurídico antes de ir ao ar.</p>
        </div>
      </div>
    </Container>
  );
}

/* ====================== Em breve (com senha) ====================== */
export function PreviewPage() {
  const { state, set } = useSite();
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState(false);
  const [email, setEmail] = useState("");
  const [warned, setWarned] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.trim().toLowerCase() !== PREVIEW_PASSWORD) return setErr(true);
    set({ unlocked: true });
  };
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-brand-red text-text-on-brand">
      <StripeField className="opacity-25" />
      <div className="relative mx-auto flex w-full max-w-[1120px] flex-1 flex-col px-6 py-10">
        <Logo variant="branca" width={150} />
        <div className="grid flex-1 items-center gap-10 py-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <SpeedStripes size={44} animate />
            <h1 className="mt-4 font-display-italic text-[52px] font-black leading-[56px]">O site novo está quase saindo do forno</h1>
            <p className="mt-4 max-w-[46ch] text-[18px] text-text-on-brand/90">Enquanto isso, o app continua funcionando. Deixe seu e-mail e a gente avisa no dia que abrir.</p>
            {warned ? (
              <p className="mt-6 inline-flex items-center gap-2 rounded-pill bg-surface-base px-4 py-2 text-[16px] font-bold text-text-primary" role="status"><Check className="size-5 text-text-success" aria-hidden />Combinado! Avisamos em {email}.</p>
            ) : (
              <form className="mt-6 flex max-w-[440px] gap-2" onSubmit={(e) => { e.preventDefault(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setWarned(true); }}>
                <label htmlFor="aviso" className="sr-only">Seu e-mail</label>
                <input id="aviso" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className={cn(field, "h-12 text-text-primary")} />
                <Button type="submit" variant="onBrand">Me avise</Button>
              </form>
            )}
          </div>
          <div className="flex flex-col items-center">
            <Float amount={8}><Mascot pose="espiando" size={240} /></Float>
            <div className="mt-4 w-full max-w-[380px] rounded-xl bg-surface-base p-6 text-text-primary shadow-2">
              <AnimatePresence mode="wait">
                {state.unlocked ? (
                  <motion.div key="u" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <p className="text-[18px] font-extrabold">Acesso liberado</p>
                    <p className="mt-1 text-[15px] text-text-secondary">Você está vendo a prévia da equipe.</p>
                    <Link href={S} className="mt-4 block"><Button block size="lg">Entrar no site</Button></Link>
                  </motion.div>
                ) : (
                  <motion.form key="f" onSubmit={submit} noValidate>
                    <p className="flex items-center gap-2 text-[17px] font-extrabold"><Lock className="size-5 text-brand-wine" aria-hidden />Acesso da equipe</p>
                    <label htmlFor="senha" className="mt-4 block text-[15px] font-bold">Senha</label>
                    <div className="relative mt-1.5">
                      <input id="senha" type={show ? "text" : "password"} value={pw} onChange={(e) => { setPw(e.target.value); setErr(false); }} aria-invalid={err} aria-describedby="senha-msg" className={cn(field, "h-12 pr-12")} autoComplete="current-password" />
                      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Esconder senha" : "Mostrar senha"} className="absolute right-1 top-1 flex size-10 items-center justify-center rounded-sm hover:bg-surface-sunken">{show ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}</button>
                    </div>
                    <p id="senha-msg" aria-live="polite" className={cn("mt-1.5 text-[14px]", err ? "font-bold text-text-danger" : "text-text-secondary")}>{err ? "Senha errada. Confira e tente de novo." : `Senha do protótipo: ${PREVIEW_PASSWORD}.`}</p>
                    <Button type="submit" block className="mt-4">Entrar</Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="text-[13px] text-text-on-brand/80">A Veloz Supermercado · protótipo com dados fictícios</p>
      </div>
    </div>
  );
}
