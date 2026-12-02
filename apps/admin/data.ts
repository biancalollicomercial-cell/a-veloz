/**
 * DADOS FICTÍCIOS do painel administrativo. Mesmos produtos do app do cliente e mesmos pedidos do app do entregador:
 * a Marina (4827, 4829), a rota R-218 do Rafael (4833, 4836, 4838) e a oferta R-226 (4841 a 4845).
 */
import { categories as clientCategories, productById, products, type Product } from "@cliente/data";
import type { OrderStatus } from "@ds/components";

export { products, productById };
export type { Product };
export const categories = clientCategories.filter((c) => c.id !== "todas");

export type Role = "equipe" | "gerencia" | "admin";
export const roleLabel: Record<Role, string> = { equipe: "Equipe", gerencia: "Gerência", admin: "Administrador" };
export const staff: Record<Role, { name: string; email: string }> = {
  equipe: { name: "Diego Alves", email: "diego.alves@aveloz.exemplo" },
  gerencia: { name: "Paula Ribeiro", email: "paula.ribeiro@aveloz.exemplo" },
  admin: { name: "Jorge Martins", email: "jorge.martins@aveloz.exemplo" },
};

/* ---------- Clientes ---------- */
export type Customer = { id: string; name: string; email: string; phone: string; cpf: string; address: string; district: string; since: string; points: number };
export const customers: Customer[] = [
  { id: "c1", name: "Marina Lopes", email: "marina.lopes@exemplo.com", phone: "(11) 91234-0002", cpf: "***.482.917-**", address: "Rua das Acácias, 120, ap. 32", district: "Vila Aurora", since: "mar. 2025", points: 1240 },
  { id: "c2", name: "Joana Prado", email: "joana.prado@exemplo.com", phone: "(11) 91234-0001", cpf: "***.301.554-**", address: "Rua dos Jacarandás, 45, casa 2", district: "Vila Aurora", since: "jan. 2026", points: 310 },
  { id: "c3", name: "Carlos Menezes", email: "carlos.menezes@exemplo.com", phone: "(11) 91234-0003", cpf: "***.776.020-**", address: "Av. das Palmeiras, 1.020, bloco B, ap. 14", district: "Jardim das Flores", since: "ago. 2025", points: 685 },
  { id: "c4", name: "Beatriz Ramos", email: "beatriz.ramos@exemplo.com", phone: "(11) 91234-0004", cpf: "***.119.845-**", address: "Rua Ipê-Roxo, 300", district: "Jardim das Flores", since: "out. 2026", points: 90 },
  { id: "c5", name: "Teresa Moura", email: "teresa.moura@exemplo.com", phone: "(11) 91234-0005", cpf: "***.640.338-**", address: "Rua Sibipiruna, 51", district: "Jardim das Flores", since: "jun. 2025", points: 455 },
  { id: "c6", name: "Luís Freitas", email: "luis.freitas@exemplo.com", phone: "(11) 91234-0006", cpf: "***.208.761-**", address: "Rua Manacá, 230", district: "Vila Aurora", since: "fev. 2026", points: 220 },
  { id: "c7", name: "Paulo Teixeira", email: "paulo.teixeira@exemplo.com", phone: "(11) 91234-0007", cpf: "***.914.402-**", address: "Rua Manacá, 18", district: "Parque das Mangueiras", since: "set. 2025", points: 760 },
  { id: "c8", name: "Lívia Castro", email: "livia.castro@exemplo.com", phone: "(11) 91234-0008", cpf: "***.535.190-**", address: "Rua Quaresmeira, 77", district: "Parque das Mangueiras", since: "mai. 2026", points: 140 },
  { id: "c9", name: "Sérgio Lima", email: "sergio.lima@exemplo.com", phone: "(11) 91234-0009", cpf: "***.087.663-**", address: "Av. dos Ipês, 1.410", district: "Vila Aurora", since: "nov. 2024", points: 2105 },
  { id: "c10", name: "Rita Nogueira", email: "rita.nogueira@exemplo.com", phone: "(11) 91234-0010", cpf: "***.372.884-**", address: "Rua Flamboyant, 9", district: "Parque das Mangueiras", since: "jul. 2026", points: 60 },
  { id: "c11", name: "Fernando Dias", email: "fernando.dias@exemplo.com", phone: "(11) 91234-0011", cpf: "***.659.471-**", address: "Rua Paineira, 300", district: "Recanto Verde", since: "abr. 2026", points: 380 },
  { id: "c12", name: "Ana Beatriz Costa", email: "ana.costa@exemplo.com", phone: "(11) 91234-0012", cpf: "***.810.226-**", address: "Rua Ipê-Amarelo, 88", district: "Vila Aurora", since: "dez. 2025", points: 515 },
];
export const customerById = (id: string) => customers.find((c) => c.id === id)!;

/* ---------- Pedidos ---------- */
export type Pay = "pix" | "cartao" | "dinheiro" | "cartao-entrega";
export const payLabel: Record<Pay, string> = { pix: "Pix", cartao: "Cartão no app", dinheiro: "Dinheiro na entrega", "cartao-entrega": "Cartão na entrega" };
export type Line = { id: string; qty: number; aisle: string; picked?: boolean; missing?: boolean };
export type AdminOrder = {
  id: string;
  customer: string;
  created: string;
  deadline: string;
  status: OrderStatus;
  mode: "entrega" | "retirada";
  pay: Pay;
  fee: number;
  lines: Line[];
  notes?: string;
  courier?: string;
  route?: string;
  history: Array<[string, string]>;
  cancelReason?: string;
  /** Separação concluída (entrega esperando rota). */
  packed?: boolean;
  /** Troca sugerida para o item em falta. */
  substitute?: { for: string; name: string; found: number; message: string };
};

const aisles: Record<string, string> = {
  arroz: "Corredor 3", feijao: "Corredor 3", cafe: "Corredor 4", biscoito: "Corredor 4", banana: "Hortifrúti", maca: "Hortifrúti", laranja: "Hortifrúti", cenoura: "Hortifrúti",
  pao: "Padaria", leite: "Corredor 6", ovos: "Corredor 6", frango: "Congelados", patinho: "Açougue", tilapia: "Congelados", guarana: "Corredor 8", agua: "Corredor 8", detergente: "Corredor 9", multiuso: "Corredor 9",
};
const L = (spec: string): Line[] => spec.split(" ").map((s) => {
  const [id, q] = s.split(":");
  return { id, qty: Number(q ?? 1), aisle: aisles[id] };
});

export const orders: AdminOrder[] = [
  { id: "4848", customer: "c11", created: "12:04", deadline: "13:00", status: "pago", mode: "retirada", pay: "pix", fee: 0, lines: L("arroz:2 feijao:2 leite:6 cafe"), history: [["12:04", "Pedido feito no site"], ["12:05", "Pix confirmado"]] },
  { id: "4845", customer: "c10", created: "11:58", deadline: "13:40", status: "pago", mode: "entrega", pay: "pix", fee: 9.9, lines: L("banana maca laranja:2 cenoura"), history: [["11:58", "Pedido feito no app"], ["11:58", "Pix confirmado"]] },
  { id: "4844", customer: "c9", created: "11:51", deadline: "13:20", status: "preparando", mode: "entrega", pay: "pix", fee: 0, lines: L("patinho:2 frango tilapia arroz feijao guarana:2"), history: [["11:51", "Pedido feito no app"], ["11:52", "Pix confirmado"], ["12:02", "Separação começou · Diego"]] },
  { id: "4842", customer: "c8", created: "11:44", deadline: "13:05", status: "preparando", mode: "entrega", pay: "dinheiro", fee: 9.9, notes: "Troco para R$ 100.", lines: L("leite:4 ovos pao biscoito:3 cafe"), history: [["11:44", "Pedido feito no app"], ["11:55", "Separação começou · Diego"]] },
  { id: "4841", customer: "c7", created: "11:40", deadline: "12:50", status: "preparando", mode: "entrega", pay: "pix", fee: 9.9, lines: L("detergente:3 multiuso:2 agua:6"), history: [["11:40", "Pedido feito no app"], ["11:41", "Pix confirmado"], ["11:50", "Separação começou · Kátia"]] },
  { id: "4838", packed: true, customer: "c4", created: "10:58", deadline: "12:35", status: "saiu", mode: "entrega", pay: "cartao-entrega", fee: 9.9, courier: "Rafael Souza", route: "R-218", lines: L("frango guarana:2 pao"), history: [["10:58", "Pedido feito no app"], ["11:10", "Separação começou · Kátia"], ["11:21", "Separado"], ["11:28", "Saiu na rota R-218 · Rafael"]] },
  { id: "4836", packed: true, customer: "c3", created: "10:52", deadline: "12:20", status: "saiu", mode: "entrega", pay: "dinheiro", fee: 9.9, notes: "Vou precisar de troco para R$ 100.", courier: "Rafael Souza", route: "R-218", lines: L("arroz cafe:2 leite:4 ovos feijao"), history: [["10:52", "Pedido feito no app"], ["11:04", "Separação começou · Diego"], ["11:20", "Separado"], ["11:28", "Saiu na rota R-218 · Rafael"]] },
  { id: "4833", customer: "c2", created: "10:47", deadline: "11:40", status: "entregue", mode: "entrega", pay: "pix", fee: 9.9, courier: "Rafael Souza", route: "R-218", lines: L("banana maca leite:2"), history: [["10:47", "Pedido feito no app"], ["10:48", "Pix confirmado"], ["11:18", "Separado"], ["11:28", "Saiu na rota R-218 · Rafael"], ["11:33", "Entregue com código"]] },
  { id: "4831", customer: "c1", created: "11:46", deadline: "13:00", status: "aguardando", mode: "entrega", pay: "pix", fee: 9.9, lines: L("arroz cafe leite:2"), history: [["11:46", "Pedido feito no app"], ["11:46", "Esperando o Pix"]] },
  { id: "4829", packed: true, customer: "c1", created: "11:05", deadline: "12:05", status: "saiu", mode: "entrega", pay: "pix", fee: 0, courier: "Rafael Souza", route: "R-218", lines: L("guarana:2 pao maca ovos"), history: [["11:05", "Pedido feito no app"], ["11:06", "Pix confirmado"], ["11:12", "Separação começou · Diego"], ["11:24", "Separado"], ["11:31", "Saiu na rota R-218 · Rafael"]] },
  {
    id: "4827", customer: "c1", created: "10:42", deadline: "11:40", status: "preparando", mode: "entrega", pay: "pix", fee: 0,
    lines: [...L("arroz leite:2 banana ovos patinho:2 frango"), { id: "cafe", qty: 1, aisle: "Corredor 4", missing: true }],
    history: [["10:42", "Pedido feito no app"], ["10:43", "Pix confirmado"], ["10:51", "Separação começou · Diego"], ["11:00", "Café em falta: troca sugerida ao cliente"]],
  },
  { id: "4824", customer: "c6", created: "09:58", deadline: "10:45", status: "entregue", mode: "entrega", pay: "cartao", fee: 9.9, courier: "Rafael Souza", route: "R-214", lines: L("cafe pao leite"), history: [["09:58", "Pedido feito no app"], ["10:31", "Entregue com código"]] },
  { id: "4819", customer: "c5", created: "09:20", deadline: "10:15", status: "saiu", mode: "entrega", pay: "pix", fee: 9.9, courier: "Rafael Souza", route: "R-214", lines: L("tilapia cenoura laranja"), history: [["09:20", "Pedido feito no app"], ["09:52", "Saiu na rota R-214 · Rafael"], ["10:14", "Ocorrência: cliente ausente"]] },
  { id: "4817", customer: "c12", created: "09:11", deadline: "11:00", status: "entregue", mode: "entrega", pay: "pix", fee: 9.9, courier: "Rafael Souza", route: "R-214", lines: L("arroz feijao detergente"), history: [["09:11", "Pedido feito no app"], ["10:52", "Entregue com código"]] },
  { id: "4812", customer: "c1", created: "09:15", deadline: "10:00", status: "pronto", mode: "retirada", pay: "cartao", fee: 0, lines: L("pao:2 maca agua:6"), history: [["09:15", "Pedido feito no app"], ["09:58", "Pronto para retirar · balcão 2"]] },
  { id: "4808", customer: "c9", created: "08:40", deadline: "09:40", status: "cancelado", mode: "entrega", pay: "pix", fee: 9.9, lines: L("multiuso:2 biscoito:4"), cancelReason: "Cliente pediu para cancelar por telefone.", history: [["08:40", "Pedido feito no app"], ["08:52", "Cancelado · Paula · Cliente pediu para cancelar por telefone."]] },
];

export function orderTotal(o: Pick<AdminOrder, "lines" | "fee">) {
  return o.lines.reduce((a, l) => a + (l.missing ? 0 : productById(l.id).price * l.qty), 0) + o.fee;
}
export const itemsCount = (o: AdminOrder) => o.lines.reduce((a, l) => a + l.qty, 0);

/** Próximo passo de cada status (botão "avançar" da lista de pedidos). */
export const nextStep: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  pago: { to: "preparando", label: "Começar separação" },
  preparando: { to: "pronto", label: "Marcar como separado" },
};

/* ---------- Entregadores e despacho ---------- */
export type CourierState = "rota" | "livre" | "pausa" | "pendente";
export type Courier = { id: string; name: string; plate: string; state: CourierState; route?: string; since?: string; rating: number; deliveries: number; balance: number; x: number; y: number };
export const couriers: Courier[] = [
  { id: "k1", name: "Rafael Souza", plate: "ABC1D23", state: "rota", route: "R-218", rating: 4.9, deliveries: 1284, balance: 153.5, x: 150, y: 150 },
  { id: "k2", name: "Bruna Alves", plate: "FGH4I56", state: "livre", since: "11:52", rating: 4.8, deliveries: 812, balance: 121, x: 70, y: 196 },
  { id: "k3", name: "Thiago Nunes", plate: "JKL7M89", state: "livre", since: "12:01", rating: 4.6, deliveries: 344, balance: 88.5, x: 64, y: 206 },
  { id: "k4", name: "Kátia Ferreira", plate: "NOP0Q12", state: "pausa", since: "11:30", rating: 4.9, deliveries: 1530, balance: 210, x: 40, y: 120 },
  { id: "k5", name: "Caio Rezende", plate: "RST3U45", state: "pendente", rating: 0, deliveries: 0, balance: 0, x: 0, y: 0 },
];
export const courierStateLabel: Record<CourierState, string> = { rota: "Em rota", livre: "Livre na loja", pausa: "Em pausa", pendente: "Cadastro pendente" };

export type OpenRoute = { id: string; orders: string[]; km: number; minutes: number; earnings: number; districts: string; firstDeadline: string };
export const openRoutes: OpenRoute[] = [
  { id: "R-226", orders: ["4841", "4842", "4844", "4845"], km: 6.4, minutes: 48, earnings: 39.9, districts: "Parque das Mangueiras, Vila Aurora", firstDeadline: "12:50" },
  { id: "R-221", orders: ["4848"], km: 5.2, minutes: 40, earnings: 31.5, districts: "Vila Aurora", firstDeadline: "12:30" },
];

export type Incident = { id: string; order: string; courier: string; kind: string; at: string; detail: string; options: string[] };
export const incidents: Incident[] = [
  { id: "oc1", order: "4819", courier: "Rafael Souza", kind: "Cliente ausente", at: "10:14", detail: "Ninguém atendeu o interfone nem o telefone. Volumes voltaram para a loja.", options: ["Reagendar a entrega", "Cancelar e estornar", "Deixar para retirada"] },
  { id: "oc2", order: "4836", courier: "Rafael Souza", kind: "Troco alto", at: "11:29", detail: "Cliente pediu troco para R$ 100 num pedido de R$ 86,40.", options: ["Liberar troco do caixa", "Pedir Pix ao cliente"] },
];

/* ---------- Estoque, cupons, catálogo ---------- */
export type Stock = { id: string; qty: number; min: number; brand: string; active: boolean; featured: boolean; slug: string };
export const stock: Stock[] = products.map((p, i) => ({
  id: p.id,
  qty: ({ cafe: 3, ovos: 5, detergente: 8, tilapia: 0 } as Record<string, number>)[p.id] ?? 18 + ((i * 37) % 90),
  min: ({ cafe: 12, ovos: 10, detergente: 15, tilapia: 6 } as Record<string, number>)[p.id] ?? 10,
  brand: ["Veloz", "Bom Grão", "Do Campo", "Serra Azul"][i % 4],
  active: p.id !== "tilapia",
  featured: !!p.from,
  slug: p.name.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
}));
export type Move = { at: string; by: string; delta: number; reason: string };
export const moves: Record<string, Move[]> = {
  cafe: [{ at: "Hoje, 11:00", by: "Diego", delta: -1, reason: "Pedido 4836" }, { at: "Hoje, 10:51", by: "Diego", delta: 0, reason: "Falta no pedido 4827: prateleira vazia" }, { at: "Ontem, 18:20", by: "Paula", delta: -6, reason: "Avaria: pacotes rasgados" }, { at: "seg, 30/11", by: "Paula", delta: 24, reason: "Entrada de fornecedor" }],
};

export type Coupon = { code: string; kind: "pct" | "valor" | "frete"; value: number; min: number; until: string; limit: number; used: number; first: boolean; campaign: string; scope: string; active: boolean };
export const coupons: Coupon[] = [
  { code: "VELOZ10", kind: "pct", value: 10, min: 0, until: "31/12/2026", limit: 1, used: 412, first: true, campaign: "Boas-vindas", scope: "Loja toda", active: true },
  { code: "FRETE0", kind: "frete", value: 0, min: 80, until: "15/12/2026", limit: 3, used: 198, first: false, campaign: "Dezembro", scope: "Loja toda", active: true },
  { code: "HORTI5", kind: "valor", value: 5, min: 40, until: "06/12/2026", limit: 1, used: 57, first: false, campaign: "Feira de quinta", scope: "Hortifrúti", active: true },
  { code: "PASCOA15", kind: "pct", value: 15, min: 60, until: "20/04/2026", limit: 1, used: 233, first: false, campaign: "Páscoa", scope: "Mercearia", active: false },
];

export type CatNode = { id: string; name: string; parent: string | null; order: number; description: string };
export const catTree: CatNode[] = [
  ...categories.map((c, i) => ({ id: c.id, name: c.label, parent: null, order: i + 1, description: "" })),
  { id: "graos", name: "Grãos e cereais", parent: "mercearia", order: 1, description: "Arroz, feijão e afins" },
  { id: "matinais", name: "Matinais", parent: "mercearia", order: 2, description: "Café, biscoitos" },
  { id: "frutas", name: "Frutas", parent: "hortifruti", order: 1, description: "" },
  { id: "legumes", name: "Legumes e verduras", parent: "hortifruti", order: 2, description: "" },
  { id: "congelados", name: "Congelados", parent: "carnes", order: 1, description: "" },
];

/* ---------- Relacionamento ---------- */
export type Plan = { id: string; name: string; price: number; benefits: string[]; basket: string[]; subscribers: number; active: boolean };
export const plans: Plan[] = [
  { id: "p1", name: "Cesta da Casa", price: 189.9, benefits: ["Frete grátis em todos os pedidos", "Entrega agendada no mesmo dia da semana"], basket: ["Arroz 5 kg", "Feijão 1 kg ×2", "Café 500 g", "Leite 1 L ×6", "Ovos 12 un."], subscribers: 86, active: true },
  { id: "p2", name: "Feira da Semana", price: 79.9, benefits: ["Hortifrúti escolhido na hora", "Troca grátis se algo vier fora do ponto"], basket: ["Banana 1 kg", "Maçã 1 kg", "Laranja 2 kg", "Cenoura 500 g"], subscribers: 41, active: true },
];
export const subscribers = [
  { customer: "c1", plan: "p1", since: "jun. 2026", next: "08/12", status: "ativo" },
  { customer: "c9", plan: "p1", since: "jan. 2026", next: "10/12", status: "ativo" },
  { customer: "c7", plan: "p2", since: "set. 2026", next: "03/12", status: "pagamento pendente" },
  { customer: "c3", plan: "p2", since: "mar. 2026", next: "sem data", status: "pausado" },
];

export const loyaltyRules = { perReal: 1, expiryMonths: 12, minOrder: 30 };
export const rewards = [
  { id: "r1", name: "R$ 5 de desconto", cost: 250, redeemed: 312, active: true },
  { id: "r2", name: "Frete grátis num pedido", cost: 400, redeemed: 128, active: true },
  { id: "r3", name: "Café 500 g", cost: 900, redeemed: 41, active: true },
];
export const pointsLog: Record<string, Array<[string, string, number]>> = {
  c1: [["Hoje", "Pedido 4829", 43], ["Ontem", "Troca: R$ 5 de desconto", -250], ["seg, 30/11", "Pedido 4790", 52], ["26/11", "Pedido 4755 cancelado", -40]],
};

export type Notice = { stage: string; title: string; text: string; push: boolean; inbox: boolean };
export const notices: Notice[] = [
  { stage: "Pagamento confirmado", title: "Pedido {pedido} confirmado", text: "Recebemos seu pagamento, {nome}. Já já começamos a separar.", push: true, inbox: true },
  { stage: "Separando", title: "Estamos separando seu pedido", text: "Escolhendo tudo com cuidado. Se faltar algo, a gente te pergunta antes de trocar.", push: false, inbox: true },
  { stage: "Item em falta", title: "Faltou um item no pedido {pedido}", text: "{item} acabou. Sugerimos uma troca: toque para aceitar ou recusar.", push: true, inbox: true },
  { stage: "Saiu para entrega", title: "Seu pedido saiu!", text: "{entregador} está a caminho. Chega em cerca de {minutos} min.", push: true, inbox: true },
  { stage: "Pronto para retirar", title: "Pode vir buscar", text: "Seu pedido {pedido} está no balcão. Mostre o código {codigo}.", push: true, inbox: true },
  { stage: "Entregue", title: "Entregue. Bom apetite!", text: "Pedido {pedido} entregue às {hora}. Conta pra gente como foi?", push: false, inbox: true },
  { stage: "Cancelado", title: "Pedido {pedido} cancelado", text: "{motivo} Os detalhes do estorno estão no pedido.", push: true, inbox: true },
];
export const noticeVars = ["{nome}", "{pedido}", "{item}", "{entregador}", "{minutos}", "{codigo}", "{hora}", "{motivo}"];

/* ---------- Logística ---------- */
export const deliveryModes = [
  { id: "rapida", name: "Entrega rápida", fee: 9.9, detail: "Em até 1 hora", active: true },
  { id: "agendada", name: "Entrega agendada", fee: 6.9, detail: "Escolhe dia e janela", active: true },
  { id: "retirada", name: "Retirada na loja", fee: 0, detail: "Cliente retira no balcão", active: true },
];
export const FREE_SHIPPING = 120;
export type Slot = { id: string; day: string; start: string; end: string; cap: number; booked: number };
export const slots: Slot[] = [
  { id: "w1", day: "Hoje", start: "14:00", end: "16:00", cap: 12, booked: 12 },
  { id: "w2", day: "Hoje", start: "16:00", end: "18:00", cap: 12, booked: 9 },
  { id: "w3", day: "Hoje", start: "18:00", end: "20:00", cap: 15, booked: 6 },
  { id: "w4", day: "Amanhã", start: "08:00", end: "10:00", cap: 10, booked: 2 },
  { id: "w5", day: "Amanhã", start: "10:00", end: "12:00", cap: 12, booked: 0 },
];

export type Fine = { id: string; courier: string; reason: string; value: number; date: string; status: "aberta" | "analise" | "aceita" | "mantida"; contest?: string };
export const fines: Fine[] = [
  { id: "M-31", courier: "Rafael Souza", reason: "Atraso acima de 30 minutos · Pedido 4790", value: 15, date: "30/11", status: "aberta" },
  { id: "M-27", courier: "Rafael Souza", reason: "Rota devolvida depois do aceite · R-190", value: 20, date: "26/11", status: "analise", contest: "A moto furou o pneu a duas quadras da loja. Mandei foto no grupo da loja." },
  { id: "M-25", courier: "Thiago Nunes", reason: "Entrega sem código · Pedido 4733", value: 10, date: "24/11", status: "mantida" },
];
export const ratings = [
  { courier: "Rafael Souza", order: "4824", stars: 5, comment: "Super educado, chegou antes do prazo." },
  { courier: "Bruna Alves", order: "4801", stars: 4, comment: "" },
  { courier: "Thiago Nunes", order: "4796", stars: 3, comment: "Demorou para achar o prédio." },
];
export const tariffs = { perStop: 6.5, perKm: 1.2, rainBonus: 3 };

/* ---------- Auditoria ---------- */
export type Audit = { id: string; at: string; who: string; action: string; target: string; order?: string };
export const audit: Audit[] = [
  { id: "a1", at: "02/12 12:02", who: "Diego Alves", action: "Começou a separação", target: "Pedido 4844", order: "4844" },
  { id: "a2", at: "02/12 11:31", who: "Paula Ribeiro", action: "Atribuiu a rota R-218 a Rafael Souza", target: "Rota R-218", order: "4829" },
  { id: "a3", at: "02/12 11:00", who: "Diego Alves", action: "Marcou café em falta e sugeriu troca", target: "Pedido 4827", order: "4827" },
  { id: "a4", at: "02/12 09:40", who: "Paula Ribeiro", action: "Mudou o preço de R$ 21,90 para R$ 18,90", target: "Café torrado e moído" },
  { id: "a5", at: "02/12 08:52", who: "Paula Ribeiro", action: "Cancelou com motivo: cliente pediu por telefone", target: "Pedido 4808", order: "4808" },
  { id: "a6", at: "01/12 19:10", who: "Jorge Martins", action: "Criou o cupom FRETE0", target: "Cupom FRETE0" },
  { id: "a7", at: "30/11 21:00", who: "Paula Ribeiro", action: "Lançou multa de R$ 15,00", target: "Multa M-31 · Rafael Souza" },
  { id: "a8", at: "30/11 08:15", who: "Jorge Martins", action: "Mudou o perfil de Diego Alves para Equipe", target: "Usuário Diego Alves" },
];

/* ---------- Números (dashboard e analytics) ---------- */
const dayNames = ["qui", "sex", "sáb", "dom", "seg", "ter", "qua", "qui", "sex", "sáb", "dom", "seg", "ter", "qua"];
const dates = ["19/11", "20/11", "21/11", "22/11", "23/11", "24/11", "25/11", "26/11", "27/11", "28/11", "29/11", "30/11", "01/12", "02/12"];
const rev = [8420, 9310, 12640, 10980, 7850, 8120, 8890, 8610, 9780, 13120, 11450, 8340, 8790, 6125];
const ord = [86, 94, 121, 108, 79, 83, 90, 88, 99, 126, 112, 85, 89, 61];
export const revenueDays = dates.map((d, i) => ({ label: `${dayNames[i]}, ${d}${i === 13 ? " (hoje, até 12:10)" : ""}`, short: i === 13 ? "hoje" : d.slice(0, 2), value: rev[i] }));
export const ordersDays = dates.map((d, i) => ({ label: `${dayNames[i]}, ${d}${i === 13 ? " (hoje, até 12:10)" : ""}`, short: i === 13 ? "hoje" : d.slice(0, 2), value: ord[i] }));
export const today = { revenue: 6125, orders: 61, ticket: 100.41, onTime: 94, yRevenueSameHour: 5480, yOrdersSameHour: 57, yTicket: 96.14, yOnTime: 91 };

export const bestSellers = [
  { id: "arroz", units: 214 }, { id: "leite", units: 498 }, { id: "banana", units: 176 }, { id: "cafe", units: 151 }, { id: "ovos", units: 133 }, { id: "pao", units: 121 },
].map((b) => ({ ...b, revenue: b.units * productById(b.id).price })).sort((a, b) => b.revenue - a.revenue);

export const peakHours = {
  rows: ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"],
  cols: ["8h", "9h", "10h", "11h", "12h", "13h", "14h", "15h", "16h", "17h", "18h", "19h", "20h", "21h"],
  values: [
    [3, 6, 8, 11, 9, 6, 4, 4, 5, 8, 13, 15, 10, 4],
    [3, 5, 9, 10, 9, 5, 4, 5, 6, 9, 14, 14, 9, 3],
    [2, 6, 8, 12, 10, 6, 5, 4, 6, 8, 12, 15, 11, 5],
    [3, 5, 7, 11, 9, 7, 5, 5, 6, 9, 13, 16, 12, 5],
    [4, 7, 9, 12, 11, 8, 6, 6, 8, 11, 16, 18, 14, 7],
    [6, 11, 15, 17, 14, 10, 8, 9, 10, 12, 14, 13, 9, 5],
    [5, 9, 13, 14, 11, 7, 5, 5, 6, 7, 9, 8, 6, 3],
  ],
};
export const courierPerf = [
  { label: "Rafael Souza", value: 97, detail: "62 entregas" }, { label: "Kátia Ferreira", value: 96, detail: "71 entregas" }, { label: "Bruna Alves", value: 92, detail: "48 entregas" }, { label: "Thiago Nunes", value: 84, detail: "29 entregas" },
];
export const pickerPerf = [
  { label: "Kátia Ferreira", value: 9.8, detail: "38 pedidos" }, { label: "Diego Alves", value: 11.2, detail: "54 pedidos" }, { label: "Paula Ribeiro", value: 13.5, detail: "12 pedidos" },
];
export const losses = [
  { label: "Hortifrúti", value: 312.4, detail: "Passou do ponto" }, { label: "Laticínios e ovos", value: 141.6, detail: "Ovos quebrados" }, { label: "Mercearia", value: 113.4, detail: "Embalagem rasgada" }, { label: "Carnes e peixes", value: 74.85, detail: "Validade" },
];
export const alerts7d = [
  { day: "Hoje", text: "Café torrado e moído abaixo do mínimo (3 de 12)", tone: "danger" as const },
  { day: "Hoje", text: "Janela de 14h às 16h lotada (12 de 12)", tone: "warning" as const },
  { day: "Ontem", text: "4 pedidos atrasaram mais de 30 minutos entre 19h e 20h", tone: "warning" as const },
  { day: "sáb, 28/11", text: "Pico de 126 pedidos, recorde do mês", tone: "success" as const },
  { day: "qui, 26/11", text: "Filé de tilápia zerou e foi desativado", tone: "danger" as const },
];
