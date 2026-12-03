/**
 * DADOS FICTÍCIOS do site. Produtos, pedidos e a cliente Marina são os mesmos do app do cliente;
 * planos, pontos e recompensas são os mesmos do painel. Nada aqui vem do sistema real da loja.
 */
import { Bike, Clock, CreditCard, HandHeart, Leaf, MapPin, PackageCheck, ShieldCheck, Sparkles, Store, Truck, type LucideIcon } from "lucide-react";
import { customers, loyaltyRules, plans, pointsLog, rewards } from "@admin/data";
import {
  FREE_SHIPPING, OUTSIDE_CEP, TEST_COUPON, TEST_OTP, categories as allCategories, deliveryAddress, deliveryFee, demoOrders, demoUser,
  maskCpf, maskPhone, normalize, offers, orderTotals, productById, products, slotDays, store, validCpf,
  type Mode, type Order, type Payment, type Product, type User,
} from "@cliente/data";

export {
  FREE_SHIPPING, OUTSIDE_CEP, TEST_COUPON, TEST_OTP, deliveryAddress, deliveryFee, demoOrders, demoUser, maskCpf, maskPhone, normalize, offers,
  orderTotals, productById, products, slotDays, store, validCpf, plans, rewards, loyaltyRules,
};
export type { Mode, Order, Payment, Product, User };

export const categories = allCategories.filter((c) => c.id !== "todas");
export const catLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? id;
export const marinaPoints = customers.find((c) => c.id === "c1")!.points;
export const marinaPointsLog = pointsLog.c1;

/** Faixa de números da home: só fatos que já existem nos outros protótipos. */
export const kpis: Array<{ icon: LucideIcon; value: string; label: string }> = [
  { icon: Bike, value: "até 1 hora", label: "na entrega rápida" },
  { icon: Clock, value: "7h às 22h", label: "todos os dias" },
  { icon: Truck, value: "Frete grátis", label: `acima de R$ ${FREE_SHIPPING}` },
  { icon: HandHeart, value: "1 ponto", label: "por real em compras" },
];

export const faq: Array<[string, string]> = [
  ["Vocês entregam no meu endereço?", "Digite o seu CEP no carrinho. Na hora a gente mostra se entrega aí, quanto custa e os horários livres."],
  ["Quanto custa a entrega?", `Entrega rápida custa R$ 9,90 e a agendada, R$ 6,90. Acima de R$ ${FREE_SHIPPING} o frete é grátis. Retirar na loja não custa nada.`],
  ["E se faltar algum produto?", "O separador avisa você antes de trocar. Você aceita a troca sugerida ou pede para tirar o item, e o valor é ajustado."],
  ["Como posso pagar?", "Pix, cartão pelo site ou dinheiro e cartão na entrega."],
  ["Como funcionam os pontos?", "Cada real em compras vira 1 ponto. Os pontos valem por 12 meses e viram desconto, frete grátis ou produtos."],
  ["Posso acompanhar o pedido?", "Sim. Em Minha conta você vê cada etapa, fala com o separador e acompanha o entregador no mapa."],
];

export const pillars: Array<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: Leaf, title: "Escolha com cuidado", text: "Fruta no ponto, pão do dia e carne cortada na hora. A gente escolhe como escolheria para casa." },
  { icon: Sparkles, title: "Rapidez de verdade", text: "Separação por corredor e entregador saindo da própria loja. Por isso dá para chegar em até 1 hora." },
  { icon: ShieldCheck, title: "Nada de surpresa", text: "Se faltar algo, você decide. Se o preço mudar no peso, você vê antes de pagar." },
  { icon: Store, title: "Loja do bairro", text: "Atendimento de quem conhece a rua, o porteiro e o seu pedido de sempre." },
];

export const timeline: Array<[string, string]> = [
  ["O começo", "A primeira loja abre as portas no bairro."],
  ["Delivery", "Os pedidos por telefone viram rotina e chega a primeira moto."],
  ["App", "O app nasce para comprar com poucos toques."],
  ["Hoje", "Site, app e entregadores conectados na mesma loja."],
];

export const testimonials: Array<{ name: string; district: string; text: string }> = [
  { name: "Marina L.", district: "Vila Aurora", text: "Faltou o café e me perguntaram antes de trocar. Pequeno detalhe que faz eu voltar." },
  { name: "Sérgio L.", district: "Vila Aurora", text: "A cesta do mês chega sempre no mesmo dia. Nem lembro mais de fazer lista." },
  { name: "Lívia C.", district: "Parque das Mangueiras", text: "Pedi às 19h e às 19h40 estava em casa. Banana no ponto certinho." },
];

export const channels: Array<{ icon: LucideIcon; label: string; value: string; detail: string }> = [
  { icon: CreditCard, label: "WhatsApp", value: "(11) 91234-0000", detail: "Das 7h às 22h" },
  { icon: MapPin, label: "Loja", value: `${store.street}, Vila Aurora`, detail: store.hours },
  { icon: PackageCheck, label: "E-mail", value: "contato@aveloz.exemplo", detail: "Resposta em horário comercial" },
];

export const institutional: Array<{ id: string; title: string; body: string[] }> = [
  { id: "privacidade", title: "Privacidade", body: ["Usamos seus dados só para entregar, cobrar e falar com você sobre o pedido.", "Você pode pedir para ver, corrigir ou apagar seus dados a qualquer momento pelo e-mail de contato."] },
  { id: "termos", title: "Termos de uso", body: ["Ao comprar no site você concorda com as regras de entrega, pagamento e troca desta página.", "Preços e ofertas valem enquanto durar o estoque."] },
  { id: "entrega", title: "Entrega", body: ["Entrega rápida em até 1 hora ou agendada no horário que você escolher.", `Frete grátis acima de R$ ${FREE_SHIPPING}. Retirada na loja sem custo.`] },
  { id: "troca", title: "Troca e devolução", body: ["Recebeu algo fora do ponto ou com defeito? Fale com a gente pelo pedido em Minha conta.", "Produtos de peso variável são cobrados pelo peso separado."] },
  { id: "pagamento", title: "Pagamento", body: ["Pix, cartão pelo site, ou dinheiro e cartão na entrega.", "Pedidos com Pix só começam a ser separados depois que o pagamento é confirmado."] },
  { id: "trabalhe", title: "Trabalhe conosco", body: ["Separação, caixa e entrega. Mande seu nome e a vaga que interessa pelo e-mail de contato."] },
  { id: "imprensa", title: "Imprensa e parcerias", body: ["Produtores da região e marcas parceiras falam com a gente pelo e-mail de contato."] },
  { id: "cookies", title: "Cookies", body: ["Usamos cookies para lembrar o seu carrinho e se você está conectado.", "Você pode apagar os cookies no seu navegador quando quiser."] },
];

export type Notice = { id: string; order: string; title: string; text: string; at: string; read: boolean };
export const notices: Notice[] = [
  { id: "n1", order: "4827", title: "Faltou um item no pedido 4827", text: "O café acabou. Sugerimos uma troca: aceite ou recuse.", at: "10:51", read: false },
  { id: "n2", order: "4829", title: "Seu pedido saiu!", text: "Rafael está a caminho. Chega em cerca de 8 min.", at: "11:31", read: false },
  { id: "n3", order: "4812", title: "Pode vir buscar", text: "Seu pedido 4812 está no balcão.", at: "09:58", read: true },
];

/** Senha da tela "Em breve" (só no protótipo). */
export const PREVIEW_PASSWORD = "aveloz";
