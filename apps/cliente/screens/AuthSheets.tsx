"use client";
import { useEffect, useState } from "react";
import { Button, OtpInput, Segmented, Sheet, TextField, useToast } from "@ds/components";
import { demoUser, maskPhone, TEST_OTP } from "../data";
import { useCliente } from "../store";

/** Duas etapas: contato e depois código. Usada para entrar e para adicionar e-mail ou telefone. */
function useOtpFlow(open: boolean, demo: "enviando" | "invalido" | null = null) {
  const [step, setStep] = useState<"contato" | "codigo">("contato");
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [sending, setSending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (!open) return;
    setStep(demo === "invalido" ? "codigo" : "contato");
    setValue(demo ? "marina.lopes@exemplo.com" : "");
    setError(undefined);
    setCode(demo === "invalido" ? "123465" : "");
    setCodeError(demo === "invalido");
    setSending(demo === "enviando");
  }, [open, demo]);
  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);
  return { step, setStep, value, setValue, error, setError, code, setCode, codeError, setCodeError, sending, setSending, checking, setChecking, wait, setWait };
}

function validate(kind: "email" | "phone", v: string) {
  if (kind === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : v.trim() ? "Esse e-mail parece incompleto. Confira o @ e o final, como .com." : "Digite seu e-mail.";
  const d = v.replace(/\D/g, "");
  return d.length === 11 ? undefined : `Digite o DDD e o número, 11 números ao todo. ${d.length ? `Faltam ${11 - d.length}.` : ""}`;
}

function OtpStep({ flow, kind, onDone, onBack }: { flow: ReturnType<typeof useOtpFlow>; kind: "email" | "phone"; onDone: () => void; onBack: () => void }) {
  const check = (c: string) => {
    flow.setCode(c);
    flow.setCodeError(false);
    if (c.length < 6) return;
    flow.setChecking(true);
    setTimeout(() => {
      flow.setChecking(false);
      if (c === TEST_OTP) onDone();
      else flow.setCodeError(true);
    }, 600);
  };
  return (
    <div className="pt-1">
      <p className="text-body">
        Mandamos um código de 6 números {kind === "email" ? "para o e-mail" : "por SMS para"} <strong className="font-extrabold">{flow.value}</strong>.
      </p>
      <div className="mt-5">
        <OtpInput value={flow.code} onChange={check} error={flow.codeError} />
      </div>
      <div className="mt-2 min-h-[42px]" aria-live="polite">
        {flow.checking ? (
          <p className="text-[15px] text-text-secondary">Conferindo o código…</p>
        ) : flow.codeError ? (
          <p className="text-[15px] leading-5 text-text-danger" role="alert">Código inválido. Confira os 6 números ou peça um novo.</p>
        ) : (
          <p className="text-caption text-text-secondary">No protótipo, o código é {TEST_OTP}.</p>
        )}
      </div>
      <div className="mt-2 flex flex-col gap-1">
        <Button variant="ghost" disabled={flow.wait > 0} onClick={() => { flow.setWait(30); flow.setCode(""); flow.setCodeError(false); }}>
          {flow.wait > 0 ? `Reenviar código em 0:${String(flow.wait).padStart(2, "0")}` : "Reenviar código"}
        </Button>
        <Button variant="ghost" onClick={onBack}>Trocar {kind === "email" ? "e-mail" : "telefone"}</Button>
      </div>
    </div>
  );
}

function ContactField({ kind, flow }: { kind: "email" | "phone"; flow: ReturnType<typeof useOtpFlow> }) {
  return kind === "email" ? (
    <TextField label="E-mail" type="email" inputMode="email" autoComplete="email" placeholder="voce@exemplo.com" value={flow.value} error={flow.error} onChange={(e) => { flow.setValue(e.target.value); flow.setError(undefined); }} />
  ) : (
    <TextField label="Celular com DDD" type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 91234-5678" value={flow.value} error={flow.error} onChange={(e) => { flow.setValue(maskPhone(e.target.value)); flow.setError(undefined); }} />
  );
}

function sendCode(kind: "email" | "phone", flow: ReturnType<typeof useOtpFlow>) {
  const err = validate(kind, flow.value);
  if (err) return flow.setError(err);
  flow.setSending(true);
  setTimeout(() => {
    flow.setSending(false);
    flow.setStep("codigo");
    flow.setWait(30);
  }, 1100);
}

export function LoginSheet() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const open = state.sheet === "entrar";
  const [kind, setKind] = useState<"email" | "phone">("email");
  const flow = useOtpFlow(open, state.authDemo);
  const close = () => { dispatch({ type: "sheet", sheet: null }); dispatch({ type: "afterLogin", sheet: null }); dispatch({ type: "authDemo", value: null }); };
  const done = () => {
    dispatch({ type: "login", user: { ...demoUser, ...(kind === "email" ? { email: flow.value.trim() } : { phone: flow.value }) } });
    dispatch({ type: "sheet", sheet: state.afterLogin });
    dispatch({ type: "afterLogin", sheet: null });
    dispatch({ type: "authDemo", value: null });
    toast({ message: "Pronto, você entrou.", duration: 2200 });
  };
  return (
    <Sheet
      open={open}
      onClose={close}
      title={flow.step === "contato" ? "Entrar" : "Digite o código"}
      footer={
        flow.step === "contato" ? (
          <Button size="lg" block loading={flow.sending} loadingLabel="Enviando código…" onClick={() => sendCode(kind, flow)}>
            Enviar código
          </Button>
        ) : undefined
      }
    >
      {flow.step === "contato" ? (
        <div className="space-y-5 pt-1">
          <p className="text-body text-text-secondary">Sem senha: mandamos um código para você confirmar que é você.</p>
          <Segmented label="Entrar com" value={kind} onChange={(k) => { setKind(k); flow.setValue(""); flow.setError(undefined); }} options={[{ id: "email", label: "E-mail" }, { id: "phone", label: "Telefone" }]} />
          <ContactField kind={kind} flow={flow} />
        </div>
      ) : (
        <OtpStep flow={flow} kind={kind} onDone={done} onBack={() => flow.setStep("contato")} />
      )}
    </Sheet>
  );
}

export function ContactSheet() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const open = state.sheet === "contato";
  const kind = state.contactKind;
  const flow = useOtpFlow(open);
  const label = kind === "email" ? "e-mail" : "telefone";
  const has = kind === "email" ? !!state.user?.email : !!state.user?.phone;
  const done = () => {
    dispatch({ type: "user", patch: kind === "email" ? { email: flow.value.trim() } : { phone: flow.value } });
    dispatch({ type: "sheet", sheet: null });
    toast({ message: `${kind === "email" ? "E-mail" : "Telefone"} confirmado e salvo.`, duration: 2400 });
  };
  return (
    <Sheet
      open={open}
      onClose={() => dispatch({ type: "sheet", sheet: null })}
      title={flow.step === "contato" ? `${has ? "Trocar" : "Adicionar"} ${label}` : "Digite o código"}
      footer={
        flow.step === "contato" ? (
          <Button size="lg" block loading={flow.sending} loadingLabel="Enviando código…" onClick={() => sendCode(kind, flow)}>
            Enviar código
          </Button>
        ) : undefined
      }
    >
      {flow.step === "contato" ? (
        <div className="space-y-5 pt-1">
          <p className="text-body text-text-secondary">
            {kind === "email" ? "Usamos o e-mail para mandar a nota fiscal e os recibos." : "Usamos o telefone para o entregador falar com você e para avisos do pedido."}
          </p>
          <ContactField kind={kind} flow={flow} />
        </div>
      ) : (
        <OtpStep flow={flow} kind={kind} onDone={done} onBack={() => flow.setStep("contato")} />
      )}
    </Sheet>
  );
}
