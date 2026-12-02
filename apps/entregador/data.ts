/**
 * Dados fictícios do app do entregador. Nomes, endereços, valores e códigos são inventados.
 * O pedido 4829 é o mesmo que a Marina acompanha no app do cliente, para os dois lados contarem a mesma história.
 */

export const TEST_OTP = "123456";

export type Courier = {
  name: string;
  email: string;
  phone: string;
  vehicle: string;
  plate: string;
  deliveries: number;
  rating: number;
};

export const courier: Courier = {
  name: "Rafael Souza",
  email: "rafael.souza@exemplo.com",
  phone: "(11) 98765-4321",
  vehicle: "Moto vermelha",
  plate: "ABC1D23",
  deliveries: 1284,
  rating: 4.9,
};

export const store = { name: "A Veloz · Vila Aurora", address: "Av. dos Ipês, 850" };

export type PayKind = "app" | "dinheiro" | "cartao";
export const payLabel: Record<PayKind, string> = { app: "Pago no app", dinheiro: "Dinheiro na entrega", cartao: "Cartão na entrega" };

export type Stop = {
  id: string;
  n: number;
  order: string;
  customer: string;
  phone: string;
  address: string;
  complement: string;
  district: string;
  notes?: string;
  deadline: string;
  eta: string;
  volumes: number;
  distance: string;
  pay: PayKind;
  /** Valor a cobrar na porta (zero quando já foi pago no app). */
  amount: number;
  /** Código de 4 números que o cliente informa na entrega. */
  code: string;
  /** Posição da parada ao longo do desenho da rota (0 a 1). */
  t: number;
};

export type Route = {
  id: string;
  earnings: number;
  km: number;
  minutes: number;
  districts: string[];
  firstDeadline: string;
  stops: Stop[];
};

const routeStops: Stop[] = [
  { id: "s1", n: 1, order: "4833", customer: "Joana Prado", phone: "(11) 91234-0001", address: "Rua dos Jacarandás, 45", complement: "casa 2", district: "Vila Aurora", notes: "Portão azul. O cachorro é manso.", deadline: "11:40", eta: "11:34", volumes: 2, distance: "1,4 km", pay: "app", amount: 0, code: "2741", t: 0.3 },
  { id: "s2", n: 2, order: "4829", customer: "Marina Lopes", phone: "(11) 91234-0002", address: "Rua das Acácias, 120", complement: "ap. 32", district: "Vila Aurora", notes: "Interfone 32. Se eu não atender, pode deixar na portaria.", deadline: "12:05", eta: "11:52", volumes: 3, distance: "2,1 km", pay: "app", amount: 0, code: "8305", t: 0.58 },
  { id: "s3", n: 3, order: "4836", customer: "Carlos Menezes", phone: "(11) 91234-0003", address: "Av. das Palmeiras, 1.020", complement: "bloco B, ap. 14", district: "Jardim das Flores", notes: "Vou precisar de troco para R$ 100.", deadline: "12:20", eta: "12:08", volumes: 4, distance: "3,0 km", pay: "dinheiro", amount: 86.4, code: "6190", t: 0.8 },
  { id: "s4", n: 4, order: "4838", customer: "Beatriz Ramos", phone: "(11) 91234-0004", address: "Rua Ipê-Roxo, 300", complement: "", district: "Jardim das Flores", deadline: "12:35", eta: "12:21", volumes: 1, distance: "1,1 km", pay: "cartao", amount: 54.9, code: "4528", t: 1 },
];

export const activeRoute: Route = {
  id: "R-218",
  earnings: 42,
  km: 7.6,
  minutes: 58,
  districts: ["Vila Aurora", "Jardim das Flores"],
  firstDeadline: "11:40",
  stops: routeStops,
};

export const offerRoute: Route = {
  id: "R-226",
  earnings: 39.9,
  km: 6.4,
  minutes: 48,
  districts: ["Parque das Mangueiras", "Vila Aurora"],
  firstDeadline: "12:50",
  stops: [
    { ...routeStops[0], id: "o1", order: "4841", customer: "Paulo Teixeira", address: "Rua Manacá, 18", pay: "app", amount: 0, code: "1122" },
    { ...routeStops[1], id: "o2", order: "4842", customer: "Lívia Castro", address: "Rua Quaresmeira, 77", pay: "dinheiro", amount: 63.2, code: "3344" },
    { ...routeStops[2], id: "o3", order: "4844", customer: "Sérgio Lima", address: "Av. dos Ipês, 1.410", pay: "app", amount: 0, code: "5566" },
    { ...routeStops[3], id: "o4", order: "4845", customer: "Rita Nogueira", address: "Rua Flamboyant, 9", pay: "app", amount: 0, code: "7788" },
  ],
};

export const availableRoutes: Route[] = [
  { ...offerRoute, id: "R-221", earnings: 31.5, km: 5.2, minutes: 40, districts: ["Vila Aurora", "Parque das Mangueiras"], firstDeadline: "12:30", stops: offerRoute.stops.slice(0, 3).map((s) => ({ ...s, pay: "app" as PayKind, amount: 0 })) },
  { ...offerRoute, id: "R-224", earnings: 54, km: 9.8, minutes: 70, districts: ["Jardim das Flores", "Recanto Verde"], firstDeadline: "13:10", stops: [...offerRoute.stops, { ...offerRoute.stops[0], id: "o5", n: 5 }] },
];

export const cashCount = (r: Route) => r.stops.filter((s) => s.pay !== "app").length;

/** Problemas que impedem a entrega. */
export const incidentTypes = [
  { id: "ausente", label: "Cliente ausente" },
  { id: "endereco", label: "Endereço não encontrado" },
  { id: "recusa", label: "Cliente recusou" },
  { id: "avaria", label: "Produto avariado" },
  { id: "acidente", label: "Acidente" },
  { id: "outro", label: "Outro motivo" },
] as const;
export type IncidentType = (typeof incidentTypes)[number]["id"];

/* Ganhos */
export type Entry = { id: string; date: string; label: string; detail: string; value: number };
export const statement: Entry[] = [
  { id: "e1", date: "Ontem", label: "Rota R-212", detail: "4 entregas · 6,8 km", value: 44 },
  { id: "e2", date: "Ontem", label: "Bônus da meta “Semana no prazo”", detail: "Meta cumprida", value: 30 },
  { id: "e3", date: "seg, 30/11", label: "Rota R-207", detail: "3 entregas · 5,1 km", value: 38.5 },
  { id: "e4", date: "seg, 30/11", label: "Multa M-31", detail: "Atraso acima de 30 minutos", value: -15 },
  { id: "e5", date: "dom, 29/11", label: "Rota R-199", detail: "5 entregas · 9,4 km", value: 56 },
];

export type Goal = { id: string; title: string; detail: string; done: number; total: number; deadline: string; bonus: number };
export const goals: Goal[] = [
  { id: "g1", title: "Fim de semana forte", detail: "25 entregas até domingo", done: 18, total: 25, deadline: "Termina dom, 06/12", bonus: 60 },
  { id: "g2", title: "Dezembro sem atraso", detail: "80 entregas no prazo no mês", done: 9, total: 80, deadline: "Termina qui, 31/12", bonus: 120 },
];

export type FineStatus = "aberta" | "analise" | "aceita" | "mantida";
export type Fine = { id: string; reason: string; detail: string; value: number; date: string; status: FineStatus; decision?: string; until?: string };
export const fines: Fine[] = [
  { id: "M-31", reason: "Atraso acima de 30 minutos", detail: "Pedido 4790 · Rota R-207", value: 15, date: "seg, 30/11", status: "aberta", until: "Dá para contestar até sex, 04/12" },
  { id: "M-27", reason: "Rota devolvida depois do aceite", detail: "Rota R-190", value: 20, date: "qui, 26/11", status: "analise" },
  { id: "M-22", reason: "Entrega sem código", detail: "Pedido 4702", value: 10, date: "sex, 20/11", status: "aceita", decision: "O cliente confirmou que recebeu. O valor volta no próximo repasse." },
  { id: "M-18", reason: "Atraso acima de 30 minutos", detail: "Pedido 4655", value: 15, date: "ter, 10/11", status: "mantida", decision: "O registro mostra a saída da loja no horário. A multa fica." },
];

/* Histórico */
export type Done = { id: string; order: string; customer: string; district: string; time: string; day: string; ok: boolean; note?: string };
export const history: Done[] = [
  { id: "h1", order: "4827", customer: "Ana B.", district: "Vila Aurora", time: "10:52", day: "Hoje", ok: true },
  { id: "h2", order: "4824", customer: "Luís F.", district: "Vila Aurora", time: "10:31", day: "Hoje", ok: true },
  { id: "h3", order: "4819", customer: "Teresa M.", district: "Jardim das Flores", time: "10:14", day: "Hoje", ok: false, note: "Cliente ausente · voltou para a loja" },
  { id: "h4", order: "4806", customer: "Rogério S.", district: "Parque das Mangueiras", time: "18:40", day: "Ontem", ok: true },
  { id: "h5", order: "4803", customer: "Helena P.", district: "Vila Aurora", time: "18:12", day: "Ontem", ok: true },
  { id: "h6", order: "4801", customer: "Caio R.", district: "Recanto Verde", time: "17:55", day: "Ontem", ok: true },
];

export function maskMoney(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 7);
  const n = Number(digits || "0") / 100;
  return { n, text: digits ? n.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) : "" };
}
