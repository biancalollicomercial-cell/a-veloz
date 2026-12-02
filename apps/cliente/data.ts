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
