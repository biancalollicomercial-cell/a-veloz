// DADOS FICTÍCIOS. Nenhum preço, produto ou endereço vem do sistema real.
import {
  Apple, Banana, Bean, Beef, Carrot, Citrus, Coffee, Cookie, CupSoda, Droplets, Drumstick, Egg, Fish, GlassWater, Milk, Sandwich, SprayCan, Wheat,
  type LucideIcon,
} from "lucide-react";

export type Category = { id: string; label: string };
export const categories: Category[] = [
  { id: "todas", label: "Todas" },
  { id: "mercearia", label: "Mercearia" },
  { id: "hortifruti", label: "Hortifrúti" },
  { id: "padaria", label: "Padaria" },
  { id: "laticinios", label: "Laticínios e ovos" },
  { id: "carnes", label: "Carnes e peixes" },
  { id: "bebidas", label: "Bebidas" },
  { id: "limpeza", label: "Limpeza" },
];

export type Product = {
  id: string;
  name: string;
  unit: string;
  category: string;
  price: number;
  from?: number;
  unitPrice?: string;
  icon: LucideIcon;
  description: string;
  info: Array<[string, string]>;
};

export const products: Product[] = [
  { id: "arroz", name: "Arroz branco tipo 1", unit: "Pacote 5 kg", category: "mercearia", price: 24.9, from: 27.9, unitPrice: "R$ 4,98/kg", icon: Wheat,
    description: "Grãos longos e soltinhos, que não empapam. Rende cerca de 60 porções.", info: [["Peso", "5 kg"], ["Tipo", "Agulhinha, tipo 1"], ["Validade mínima", "6 meses"], ["Conservação", "Local seco e arejado"]] },
  { id: "cafe", name: "Café torrado e moído", unit: "Pacote 500 g", category: "mercearia", price: 18.9, from: 22.9, unitPrice: "R$ 37,80/kg", icon: Coffee,
    description: "Torra média, sabor encorpado e aroma intenso. Bom para coador e cafeteira.", info: [["Peso", "500 g"], ["Torra", "Média"], ["Moagem", "Média"], ["Validade mínima", "4 meses"]] },
  { id: "feijao", name: "Feijão carioca tipo 1", unit: "Pacote 1 kg", category: "mercearia", price: 8.49, from: 9.99, unitPrice: "R$ 8,49/kg", icon: Bean,
    description: "Grãos selecionados, cozimento rápido e caldo grosso.", info: [["Peso", "1 kg"], ["Tipo", "1"], ["Validade mínima", "6 meses"]] },
  { id: "biscoito", name: "Biscoito de maisena", unit: "Pacote 200 g", category: "mercearia", price: 3.99, unitPrice: "R$ 19,95/kg", icon: Cookie,
    description: "Crocante e leve, para o café da tarde.", info: [["Peso", "200 g"], ["Validade mínima", "3 meses"]] },
  { id: "banana", name: "Banana prata", unit: "Aprox. 1 kg", category: "hortifruti", price: 6.98, unitPrice: "R$ 6,98/kg", icon: Banana,
    description: "Escolhida no ponto, chega amarelinha. O peso final pode variar um pouco.", info: [["Venda", "Por quilo"], ["Origem", "Vale do Ribeira, SP"]] },
  { id: "maca", name: "Maçã gala", unit: "Aprox. 1 kg", category: "hortifruti", price: 9.98, from: 11.9, unitPrice: "R$ 9,98/kg", icon: Apple,
    description: "Doce e crocante. Cerca de 6 unidades por quilo.", info: [["Venda", "Por quilo"], ["Origem", "Fraiburgo, SC"]] },
  { id: "laranja", name: "Laranja pera", unit: "Aprox. 1 kg", category: "hortifruti", price: 4.99, unitPrice: "R$ 4,99/kg", icon: Citrus,
    description: "Suculenta, boa para suco.", info: [["Venda", "Por quilo"], ["Origem", "Bebedouro, SP"]] },
  { id: "cenoura", name: "Cenoura", unit: "Aprox. 500 g", category: "hortifruti", price: 2.49, unitPrice: "R$ 4,98/kg", icon: Carrot,
    description: "Firme e adocicada.", info: [["Venda", "Por quilo"], ["Origem", "São Gotardo, MG"]] },
  { id: "pao", name: "Pão de forma integral", unit: "Pacote 500 g", category: "padaria", price: 8.99, unitPrice: "R$ 17,98/kg", icon: Sandwich,
    description: "Macio, com grãos integrais. Fatiado.", info: [["Peso", "500 g"], ["Fatias", "Cerca de 22"]] },
  { id: "leite", name: "Leite integral", unit: "Caixa 1 L", category: "laticinios", price: 5.29, unitPrice: "R$ 5,29/L", icon: Milk,
    description: "Leite UHT integral.", info: [["Volume", "1 L"], ["Tipo", "UHT integral"]] },
  { id: "ovos", name: "Ovos brancos grandes", unit: "Bandeja 12 un.", category: "laticinios", price: 11.9, from: 13.5, unitPrice: "R$ 0,99/un.", icon: Egg,
    description: "Ovos tipo grande, de granja.", info: [["Quantidade", "12 unidades"], ["Tipo", "Grande"]] },
  { id: "frango", name: "Frango inteiro congelado", unit: "Aprox. 2,2 kg", category: "carnes", price: 21.78, unitPrice: "R$ 9,90/kg", icon: Drumstick,
    description: "O preço final segue o peso da peça escolhida na separação.", info: [["Venda", "Por quilo"], ["Conservação", "Congelado a −18 °C"]] },
  { id: "patinho", name: "Patinho moído", unit: "Bandeja 500 g", category: "carnes", price: 21.45, from: 23.45, unitPrice: "R$ 42,90/kg", icon: Beef,
    description: "Moído na hora, magro.", info: [["Peso", "500 g"], ["Conservação", "Resfriado de 0 a 4 °C"]] },
  { id: "tilapia", name: "Filé de tilápia", unit: "Bandeja 500 g", category: "carnes", price: 24.95, unitPrice: "R$ 49,90/kg", icon: Fish,
    description: "Sem espinhas, congelado.", info: [["Peso", "500 g"], ["Conservação", "Congelado a −18 °C"]] },
  { id: "guarana", name: "Refrigerante de guaraná", unit: "Garrafa 2 L", category: "bebidas", price: 7.49, from: 8.99, unitPrice: "R$ 3,75/L", icon: CupSoda,
    description: "Gelado em casa em poucas horas.", info: [["Volume", "2 L"]] },
  { id: "agua", name: "Água mineral sem gás", unit: "Garrafa 1,5 L", category: "bebidas", price: 2.79, unitPrice: "R$ 1,86/L", icon: GlassWater,
    description: "Água mineral natural.", info: [["Volume", "1,5 L"]] },
  { id: "detergente", name: "Detergente neutro", unit: "Frasco 500 ml", category: "limpeza", price: 2.49, from: 2.99, unitPrice: "R$ 4,98/L", icon: Droplets,
    description: "Rende bem e não resseca as mãos.", info: [["Volume", "500 ml"]] },
  { id: "multiuso", name: "Limpador multiuso", unit: "Frasco 500 ml", category: "limpeza", price: 6.9, unitPrice: "R$ 13,80/L", icon: SprayCan,
    description: "Para cozinha, banheiro e superfícies laváveis.", info: [["Volume", "500 ml"]] },
];

export const productById = (id: string) => products.find((p) => p.id === id)!;
export const offers = products.filter((p) => p.from);
export const FREE_SHIPPING = 120;
export const TEST_COUPON = { code: "VELOZ10", pct: 0.1 };
export const address = "Rua das Acácias, 120";

export function normalize(s: string) {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

// ---------- Conta, pedidos e entrega (tudo fictício) ----------

export type User = { name: string; email: string | null; phone: string | null; cpf: string | null };
export const demoUser: User = { name: "Marina Lopes", email: "marina.lopes@exemplo.com", phone: null, cpf: null };

export const store = { name: "A Veloz · Vila Aurora", street: "Av. dos Ipês, 850", hours: "Todos os dias, das 7h às 22h" };
export const deliveryAddress = { street: "Rua das Acácias, 120", district: "Vila Aurora", cep: "04567-120", city: "São Paulo, SP" };
export const OUTSIDE_CEP = "09999-000";

export const recentSearches = ["café", "banana", "detergente", "leite"];

export type Mode = "rapida" | "agendada" | "retirada";
export const deliveryFee: Record<Mode, number> = { rapida: 9.9, agendada: 6.9, retirada: 0 };
export const slotDays = [
  { id: "hoje", label: "Hoje", date: "qua., 2 dez.", slots: ["16h às 17h", "17h às 18h", "19h às 20h"] },
  { id: "amanha", label: "Amanhã", date: "qui., 3 dez.", slots: ["8h às 9h", "9h às 10h", "10h às 11h", "14h às 15h", "18h às 19h"] },
  { id: "sexta", label: "Sexta", date: "sex., 4 dez.", slots: ["8h às 9h", "11h às 12h", "15h às 16h"] },
];

export type Payment = "pix" | "dinheiro" | "cartao";
export type OrderItem = { id: string; qty: number; status?: "trocado" | "removido"; substitute?: { name: string; unit: string; price: number } };
export type Order = {
  id: string;
  date: string;
  mode: "entrega" | "retirada";
  status: "aguardando" | "pago" | "preparando" | "saiu" | "pronto" | "entregue" | "cancelado";
  payment: Payment;
  items: OrderItem[];
  fee: number;
  when: string;
  times: string[];
  /** Item em falta esperando resposta do cliente. */
  pending?: { itemId: string; suggestion: { name: string; unit: string; price: number }; seconds: number };
  chat: "aberto" | "encerrado";
  refund?: number;
  ifMissing?: "trocar" | "remover";
  coupon?: number;
  canceledNote?: string;
};

export const demoOrders: Order[] = [
  {
    id: "4829", date: "Hoje, 11:05", mode: "entrega", status: "saiu", payment: "pix", fee: 0, when: "Chega em 8 min",
    items: [{ id: "guarana", qty: 2 }, { id: "pao", qty: 1 }, { id: "maca", qty: 1 }, { id: "ovos", qty: 1 }],
    times: ["11:06", "11:12", "11:31"], chat: "encerrado",
  },
  {
    id: "4827", date: "Hoje, 10:42", mode: "entrega", status: "preparando", payment: "pix", fee: 0, when: "Chega até 11:40",
    items: [{ id: "arroz", qty: 1 }, { id: "cafe", qty: 1 }, { id: "leite", qty: 2 }, { id: "banana", qty: 1 }, { id: "ovos", qty: 1 }, { id: "patinho", qty: 2 }, { id: "frango", qty: 1 }],
    times: ["10:43", "10:51"],
    pending: { itemId: "cafe", suggestion: { name: "Café extraforte torrado e moído", unit: "Pacote 500 g", price: 19.49 }, seconds: 272 },
    chat: "aberto",
  },
  {
    id: "4812", date: "Hoje, 09:15", mode: "retirada", status: "pronto", payment: "cartao", fee: 0, when: "Pronto desde 09:58",
    items: [{ id: "pao", qty: 2 }, { id: "maca", qty: 1 }, { id: "agua", qty: 6 }],
    times: ["09:15", "09:22", "09:58"], chat: "encerrado",
  },
  {
    id: "4790", date: "Seg., 30 nov.", mode: "entrega", status: "entregue", payment: "pix", fee: 9.9, when: "Entregue às 18:36",
    items: [
      { id: "feijao", qty: 2 }, { id: "tilapia", qty: 1, status: "trocado", substitute: { name: "Filé de merluza", unit: "Bandeja 500 g", price: 19.9 } },
      { id: "detergente", qty: 3 }, { id: "guarana", qty: 1, status: "removido" },
    ],
    times: ["17:40", "17:48", "18:12", "18:36"], chat: "encerrado", refund: 12.54,
  },
  {
    id: "4755", date: "Qui., 26 nov.", mode: "entrega", status: "cancelado", payment: "pix", fee: 9.9, when: "Cancelado às 15:02",
    items: [{ id: "multiuso", qty: 2 }, { id: "biscoito", qty: 4 }],
    times: [], chat: "encerrado", canceledNote: "Você cancelou antes da separação. Os R$ 39,66 voltaram para o seu Pix em 26 nov.",
  },
];

/** Validação real de CPF (dígitos verificadores), só no navegador. */
export function validCpf(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const calc = (n: number) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += Number(d[i]) * (n + 1 - i);
    const r = (s * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}

export function maskCpf(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  return d.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
export function maskPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
export const TEST_OTP = "123456";

export function orderTotals(o: Order) {
  let sub = 0;
  for (const it of o.items) {
    if (it.status === "removido") continue;
    sub += it.substitute ? it.substitute.price * it.qty : productById(it.id).price * it.qty;
  }
  return { subtotal: sub, total: sub + o.fee };
}
