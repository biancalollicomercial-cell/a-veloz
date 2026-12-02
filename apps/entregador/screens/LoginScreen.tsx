"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button, Float, Logo, Mascot, OtpInput, StripeField, TextField, ease } from "@ds/components";
import { courier, TEST_OTP } from "../data";
import { useEntregador } from "../store";
import { ProtoNote } from "./shared";

const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const hide = (v: string) => v.replace(/^(.)[^@]*(@.*)$/, "$1•••$2");

/** 1. Login: e-mail cadastrado na loja e depois o código. */
export function LoginScreen() {
  const { state, dispatch } = useEntregador();
  const demo = state.loginDemo;
  const [step, setStep] = useState<"email" | "codigo">(demo === "invalido" ? "codigo" : "email");
  const [email, setEmail] = useState(demo ? courier.email : "");
  const [emailErr, setEmailErr] = useState<string>();
  const [sending, setSending] = useState(demo === "enviando");
  const [code, setCode] = useState(demo === "invalido" ? "111111" : "");
  const [codeErr, setCodeErr] = useState(demo === "invalido");
  const [checking, setChecking] = useState(false);
  const [wait, setWait] = useState(30);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (step !== "codigo" || wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [step, wait]);

  const send = () => {
    if (!validEmail(email)) return setEmailErr("Digite um e-mail válido, como nome@exemplo.com.");
    setEmailErr(undefined);
    setSending(true);
    timer.current = setTimeout(() => {
      setSending(false);
      setStep("codigo");
      setWait(30);
    }, 1200);
  };

  const check = (v: string) => {
    setCode(v);
    setCodeErr(false);
    if (v.length < 6) return;
    setChecking(true);
    timer.current = setTimeout(() => {
      setChecking(false);
      if (v === TEST_OTP) dispatch({ type: "patch", patch: { logged: true, loginDemo: null, tab: "inicio", stack: [] } });
      else setCodeErr(true);
    }, 700);
  };

  return (
    <div className="flex h-full flex-col bg-brand-red">
      {/* topo de marca */}
      <div className="relative shrink-0 overflow-hidden px-6 pb-8 pt-[calc(var(--top-inset)+12px)] text-text-on-brand">
        <StripeField />
        <div className="relative flex items-center gap-2">
          <Logo variant="branca" width={124} />
          <span className="rounded-pill bg-brand-yellow px-2.5 py-0.5 text-[13px] font-extrabold text-brand-graphite">Entregador</span>
        </div>
        <div className="relative mt-5 pr-[120px]">
          <h1 className="font-display-italic text-[32px] font-black leading-9">Bora para a rua?</h1>
          <p className="mt-2 text-[17px] leading-6 text-white/90">Entre com o e-mail cadastrado na loja.</p>
        </div>
        <Float amount={5} className="absolute -bottom-4 right-1">
          <Mascot pose="com-a-caixa" size={150} />
        </Float>
      </div>

      {/* painel */}
      <div className="relative flex-1 rounded-t-xl bg-surface-base px-6 pb-[var(--bottom-inset)] pt-7">
        <AnimatePresence mode="wait" initial={false}>
          {step === "email" ? (
            <motion.form
              key="email"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25, ease }}
              className="flex h-full flex-col"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              noValidate
            >
              <TextField
                label="E-mail"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="nome@exemplo.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailErr(undefined);
                }}
                error={emailErr}
                hint="O mesmo que você passou para a loja no cadastro."
              />
              <div className="mt-auto pb-4 pt-6">
                <Button type="submit" size="lg" block loading={sending} loadingLabel="Enviando código…">
                  Enviar código
                </Button>
              </div>
            </motion.form>
          ) : (
            <motion.div key="codigo" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.25, ease }} className="flex h-full flex-col">
              <h2 className="text-subtitle">Digite o código</h2>
              <p className="mt-1 text-body text-text-secondary">
                Mandamos 6 números para <strong className="text-text-primary">{hide(email)}</strong>.
              </p>
              <div className="mt-5">
                <OtpInput value={code} onChange={check} error={codeErr} />
              </div>
              <div aria-live="polite" className="mt-3 min-h-6 text-[15px]">
                {checking && <span className="text-text-secondary">Conferindo…</span>}
                {codeErr && !checking && <span className="font-bold text-text-danger">Código inválido. Confira os números e tente de novo.</span>}
              </div>
              <div className="mt-2 flex items-center justify-between">
                <button type="button" onClick={() => { setStep("email"); setCode(""); setCodeErr(false); }} className="h-11 text-[17px] font-bold underline underline-offset-4">
                  Trocar e-mail
                </button>
                <button type="button" disabled={wait > 0} onClick={() => setWait(30)} className="h-11 text-[15px] font-bold text-text-primary underline underline-offset-4 disabled:text-text-secondary disabled:no-underline">
                  {wait > 0 ? `Reenviar em ${wait} s` : "Reenviar código"}
                </button>
              </div>
              <div className="mt-auto pb-4">
                <ProtoNote>No protótipo, o código é {TEST_OTP}.</ProtoNote>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
