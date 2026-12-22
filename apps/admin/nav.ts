import {
  BadgePercent, Bell, Boxes, CalendarClock, ClipboardCheck, FolderTree, Gauge, HandHeart, History, LayoutDashboard, LifeBuoy, Package, Receipt, Repeat, Settings, ShieldCheck, Truck, Users, Bike,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "./data";

export type PageId =
  | "dashboard" | "pedidos" | "separacao" | "despacho" | "produtos" | "categorias" | "estoque" | "cupons"
  | "clientes" | "planos" | "fidelidade" | "notificacoes" | "entregadores" | "entregas" | "auditoria" | "analytics";

export type NavItem = { id: PageId; label: string; href: string; icon: LucideIcon; roles: Role[]; n: number };

const all: Role[] = ["equipe", "gerencia", "admin"];
const mgr: Role[] = ["gerencia", "admin"];
const adm: Role[] = ["admin"];

/**
 * Menu agrupado pelas cinco seções do inventário. Quem vê o quê por perfil é uma proposta: a loja precisa validar.
 */
export const nav: Array<{ group: string; items: NavItem[] }> = [
  {
    group: "Operação do dia",
    items: [
      { id: "dashboard", n: 1, label: "Dashboard", href: "/admin", icon: LayoutDashboard, roles: all },
      { id: "pedidos", n: 2, label: "Pedidos", href: "/admin/pedidos", icon: Receipt, roles: all },
      { id: "separacao", n: 3, label: "Separação", href: "/admin/separacao", icon: ClipboardCheck, roles: all },
      { id: "despacho", n: 4, label: "Despacho", href: "/admin/despacho", icon: Truck, roles: all },
    ],
  },
  {
    group: "Catálogo",
    items: [
      { id: "produtos", n: 5, label: "Produtos", href: "/admin/produtos", icon: Package, roles: mgr },
      { id: "categorias", n: 6, label: "Categorias", href: "/admin/categorias", icon: FolderTree, roles: mgr },
      { id: "estoque", n: 7, label: "Estoque", href: "/admin/estoque", icon: Boxes, roles: all },
      { id: "cupons", n: 8, label: "Cupons", href: "/admin/cupons", icon: BadgePercent, roles: mgr },
    ],
  },
  {
    group: "Clientes e relacionamento",
    items: [
      { id: "clientes", n: 9, label: "Clientes", href: "/admin/clientes", icon: Users, roles: all },
      { id: "planos", n: 10, label: "Planos mensais", href: "/admin/planos", icon: Repeat, roles: mgr },
      { id: "fidelidade", n: 11, label: "Fidelidade", href: "/admin/fidelidade", icon: HandHeart, roles: mgr },
      { id: "notificacoes", n: 12, label: "Notificações", href: "/admin/notificacoes", icon: Bell, roles: adm },
    ],
  },
  {
    group: "Logística",
    items: [
      { id: "entregadores", n: 13, label: "Entregadores", href: "/admin/entregadores", icon: Bike, roles: mgr },
      { id: "entregas", n: 14, label: "Entregas", href: "/admin/entregas", icon: CalendarClock, roles: mgr },
    ],
  },
  {
    group: "Controle",
    items: [
      { id: "auditoria", n: 15, label: "Auditoria", href: "/admin/auditoria", icon: ShieldCheck, roles: adm },
      { id: "analytics", n: 16, label: "Analytics", href: "/admin/analytics", icon: Gauge, roles: mgr },
    ],
  },
];

export const flatNav = nav.flatMap((g) => g.items);
export const extraNav = [
  { label: "Configurações", icon: Settings, roles: adm },
  { label: "Ajuda", icon: LifeBuoy, roles: all },
];
export const HistoryIcon = History;
