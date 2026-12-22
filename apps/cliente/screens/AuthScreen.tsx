"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button, Float, Logo, Mascot, Segmented, SpeedBurst, SpeedStripes, StripeField, TextField, cn, ease, useToast, type MascotPose } from "@ds/components";
import { demoUser, maskCpf, maskPhone, validCpf } from "../data";
import { useCliente, type AuthMode } from "../store";
import { ContactField, OtpStep, sendCode, useOtpFlow, validate } from "./AuthSheets";

/** Topo vermelho com logo, riscos e o guepardo; o painel branco sobe por cima dele. */
function Hero({ pose, onBack }: { pose: MascotPose; onBack: () => void }) {
  return (
    <div className="relative h-[236px] shrink-0 overflow-hidden bg-brand-red pt-[var(--top-inset)]">
      <StripeField />
      <button type="button" onClick={onBack} aria-label="Voltar" className="relative z-10 ml-1 flex size-11 items-center justify-center rounded-pill text-white active:bg-brand-wine">
        <ChevronLeft className="size-7" aria-hidden />
      </button>
      <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease }} className="relative z-10 mt-2 px-5">
        <Logo variant="branca" width={150} />
        <SpeedStripes size={34} animate className="mt-2" />
      </motion.div>
      <motion.div className="absolute -bottom-6 right-1" initial={{ x: 120, rotate: 10 }} animate={{ x: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.1 }}>
        <Float amount={6}>
          <Mascot pose={pose} size={178} />
        </Float>
      </motion.div>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease, delay: 0.05 }}
      className="no-scrollbar relative z-10 -mt-6 flex-1 overflow-y-auto overscroll-contain rounded-t-xl bg-surface-base px-5 pb-[calc(var(--bottom-inset)+16px)] pt-6"
    >
      {children}
    </motion.div>
  );
}

function Title({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-5">
      <h1 className="font-display-italic text-[28px] font-black leading-8">{children}</h1>
      {sub && <p className="mt-1.5 text-body text-text-secondary">{sub}</p>}
    </div>
  );
}

function SwitchLink({ text, action, onClick }: { text: string; action: string; onClick: () => void }) {
  return (
    <p className="mt-6 text-center text-body text-text-secondary">
      {text}{" "}
      <button type="button" onClick={onClick} className="min-h-11 font-extrabold text-brand-red underline underline-offset-4">
        {action}
      </button>
    </p>
  );
}

export function AuthScreen({ mode }: { mode: AuthMode }) {
  return mode === "entrar" ? <SignIn /> : <SignUp />;
}

/** Entrar sem senha: e-mail ou telefone, depois o código. */
function SignIn() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const [kind, setKind] = useState<"email" | "phone">("email");
  const flow = useOtpFlow(true, state.authDemo);
  const back = () => {
    dispatch({ type: "closeAuth" });
    dispatch({ type: "afterLogin", sheet: null });
    dispatch({ type: "authDemo", value: null });
  };
  const done = () => {
    dispatch({ type: "login", user: { ...demoUser, ...(kind === "email" ? { email: flow.value.trim() } : { phone: flow.value }) } });
    dispatch({ type: "closeAuth" });
    dispatch({ type: "sheet", sheet: state.afterLogin });
    dispatch({ type: "afterLogin", sheet: null });
    dispatch({ type: "authDemo", value: null });
    toast({ message: "Pronto, você entrou.", duration: 2200 });
  };
  return (
    <div className="flex h-full flex-col bg-brand-red">
      <Hero pose="pode-confiar" onBack={flow.step === "codigo" ? () => flow.setStep("contato") : back} />
      <Panel>
        <AnimatePresence mode="wait" initial={false}>
          {flow.step === "contato" ? (
            <motion.div key="contato" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25, ease }}>
              <Title sub="Sem senha: mandamos um código para confirmar que é você.">Que bom te ver de novo.</Title>
              <div className="space-y-5">
                <Segmented label="Entrar com" value={kind} onChange={(k) => { setKind(k); flow.setValue(""); flow.setError(undefined); }} options={[{ id: "email", label: "E-mail" }, { id: "phone", label: "Telefone" }]} />
                <ContactField kind={kind} flow={flow} />
                <Button size="lg" block loading={flow.sending} loadingLabel="Enviando código…" onClick={() => sendCode(kind, flow)}>
                  Enviar código
                </Button>
              </div>
              <SwitchLink text="Ainda não tem conta?" action="Criar conta" onClick={() => dispatch({ type: "openAuth", mode: "criar" })} />
            </motion.div>
          ) : (
            <motion.div key="codigo" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.25, ease }}>
              <Title>Digite o código.</Title>
              <OtpStep flow={flow} kind={kind} onDone={done} onBack={() => flow.setStep("contato")} />
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>
    </div>
  );
}

type Form = { name: string; email: string; phone: string; cpf: string; terms: boolean };
type Errors = Partial<Record<keyof Form, string>>;

function check(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().split(/\s+/).length < 2) e.name = f.name.trim() ? "Escreva nome e sobrenome, como no documento." : "Digite seu nome completo.";
  const em = validate("email", f.email);
  if (em) e.email = em;
  const ph = validate("phone", f.phone);
  if (ph) e.phone = ph;
  if (f.cpf && !validCpf(f.cpf)) e.cpf = "CPF inválido. Confira os 11 números ou deixe em branco por enquanto.";
  if (!f.terms) e.terms = "Para criar a conta, aceite os termos de uso.";
  return e;
}

/** Criar conta: dados, confirmação do celular por código e a comemoração no fim. */
function SignUp() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const demo = state.authDemo;
  const [step, setStep] = useState<"dados" | "codigo" | "pronto">("dados");
  const [f, setF] = useState<Form>({ name: "", email: "", phone: "", cpf: "", terms: false });
  const [err, setErr] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const flow = useOtpFlow(true);

  useEffect(() => {
    if (demo === "erros") {
      const bad = { name: "Marina", email: "marina@", phone: "(11) 9123", cpf: "", terms: false };
      setF(bad);
      setErr(check(bad));
      setStep("dados");
    } else if (demo === "criada") {
      setF({ name: "Marina Lopes", email: "marina.lopes@exemplo.com", phone: "(11) 91234-5678", cpf: "", terms: true });
      setStep("pronto");
    }
  }, [demo]);

  const set = (k: keyof Form, v: string | boolean) => {
    setF((x) => ({ ...x, [k]: v }));
    setErr((e) => ({ ...e, [k]: undefined }));
  };
  const submit = () => {
    const e = check(f);
    setErr(e);
    if (Object.values(e).some(Boolean)) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      flow.setValue(f.phone);
      flow.setCode("");
      flow.setWait(30);
      setStep("codigo");
    }, 1000);
  };
  const back = () => {
    if (step === "codigo") return setStep("dados");
    dispatch({ type: "closeAuth" });
    dispatch({ type: "authDemo", value: null });
  };
  const start = () => {
    dispatch({ type: "login", user: { name: f.name.trim(), email: f.email.trim(), phone: f.phone, cpf: f.cpf ? maskCpf(f.cpf) : null } });
    dispatch({ type: "closeAuth" });
    dispatch({ type: "authDemo", value: null });
    if (state.afterLogin) dispatch({ type: "sheet", sheet: state.afterLogin });
    else dispatch({ type: "tab", tab: "home" });
    dispatch({ type: "afterLogin", sheet: null });
  };

  if (step === "pronto")
    return (
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-brand-red px-8 pb-[var(--bottom-inset)] text-center text-white">
        <StripeField />
        <motion.div className="relative" initial={{ scale: 0.3, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 240, damping: 12 }}>
          <Float amount={6}>
            <Mascot pose="guepardo-de-bone-vermelho-fazendo-joinha" size={210} />
          </Float>
          <SpeedBurst trigger={1} onMount radius={150} count={16} />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4, ease }} className="relative mt-4 font-display-italic text-[32px] font-black leading-9">
          Conta criada, {f.name.trim().split(" ")[0]}!
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="relative mt-2 text-body">
          Seu cupom de boas-vindas já está guardado: VELOZ10 dá 10% na primeira compra.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.35, ease }} className="relative mt-8 w-full">
          <Button size="lg" block variant="secondary" onClick={start}>
            Começar a comprar
          </Button>
        </motion.div>
      </div>
    );

  return (
    <div className="flex h-full flex-col bg-brand-red">
      <Hero pose="apresentando" onBack={back} />
      <Panel>
        <AnimatePresence mode="wait" initial={false}>
          {step === "dados" ? (
            <motion.div key="dados" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25, ease }}>
              <Title sub="Com ela você acompanha pedidos, guarda favoritos e ganha 10% na primeira compra.">Crie sua conta em 1 minuto.</Title>
              <form noValidate className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit(); }}>
                <TextField label="Nome completo" autoComplete="name" value={f.name} error={err.name} onChange={(e) => set("name", e.target.value)} />
                <TextField label="E-mail" type="email" inputMode="email" autoComplete="email" placeholder="voce@exemplo.com" value={f.email} error={err.email} onChange={(e) => set("email", e.target.value)} />
                <TextField label="Celular com DDD" type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 91234-5678" hint="Mandamos um código para confirmar." value={f.phone} error={err.phone} onChange={(e) => set("phone", maskPhone(e.target.value))} />
                <TextField label="CPF (opcional)" inputMode="numeric" placeholder="000.000.000-00" hint="Pode deixar para o primeiro pedido. Ele vai na nota fiscal." value={f.cpf} error={err.cpf} onChange={(e) => set("cpf", maskCpf(e.target.value))} />
                <div>
                  <label className="flex cursor-pointer items-start gap-3 py-1">
                    <input type="checkbox" className="peer sr-only" checked={f.terms} onChange={(e) => set("terms", e.target.checked)} aria-invalid={!!err.terms || undefined} />
                    <span aria-hidden className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[6px] ring-2 ring-inset transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-wine", f.terms ? "bg-brand-wine ring-brand-wine" : err.terms ? "ring-status-danger" : "ring-border-field")}>
                      <AnimatePresence>{f.terms && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="size-4 text-white" strokeWidth={3.5} /></motion.span>}</AnimatePresence>
                    </span>
                    <span className="text-[15px] leading-[21px]">
                      Li e aceito os{" "}
                      <button type="button" className="font-bold underline underline-offset-2" onClick={() => toast({ message: "Os termos abrem no site da A Veloz. Fora do protótipo.", duration: 2400 })}>termos de uso</button> e a{" "}
                      <button type="button" className="font-bold underline underline-offset-2" onClick={() => toast({ message: "A política abre no site da A Veloz. Fora do protótipo.", duration: 2400 })}>política de privacidade</button>.
                    </span>
                  </label>
                  {err.terms && <p className="mt-1 text-[15px] text-text-danger" role="alert">{err.terms}</p>}
                </div>
                <Button type="submit" size="lg" block loading={sending} loadingLabel="Criando conta…">
                  Criar conta
                </Button>
              </form>
              <SwitchLink text="Já tem conta?" action="Entrar" onClick={() => dispatch({ type: "openAuth", mode: "entrar" })} />
            </motion.div>
          ) : (
            <motion.div key="codigo" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.25, ease }}>
              <Title>Confirme seu celular.</Title>
              <OtpStep flow={flow} kind="phone" onDone={() => setStep("pronto")} onBack={() => setStep("dados")} />
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>
    </div>
  );
}
