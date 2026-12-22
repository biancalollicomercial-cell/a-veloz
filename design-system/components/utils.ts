export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
/** "R$ 24,90" com espaço inseparável, formato único do app. */
export function formatBRL(value: number) {
  return brl.format(value).replace(/\s/, " ");
}

export function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export const ease = [0.22, 1, 0.36, 1] as const;
