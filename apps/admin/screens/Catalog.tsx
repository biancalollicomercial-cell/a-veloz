"use client";
import { motion } from "framer-motion";
import { AlertTriangle, History, ImagePlus, Pencil, Plus, Search, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Card, DeskButton, DeskField, Modal, PageHeader, Pill, Select, Table, cn, inputClass, textareaClass, useToast } from "@ds/components";
import { categories, products, type CatNode, type Coupon, type Move } from "../data";
import { useAdmin } from "../store";
import { Empty, money, SkeletonRows } from "./ui";

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const slugify = (s: string) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const catLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? id;
const parseMoney = (s: string) => Number(s.replace(/[^\d,]/g, "").replace(",", "."));
const fmtInput = (n: number) => n.toFixed(2).replace(".", ",");

/** Produto como o painel enxerga: base do app + edições feitas aqui. */
function useCatalog() {
  const { state } = useAdmin();
  return useMemo(() => {
    const base = products.map((p) => {
      const e = state.productEdits[p.id] ?? {};
      const s = state.stock.find((x) => x.id === p.id)!;
      return { id: p.id, icon: p.icon, name: e.name ?? p.name, unit: e.unit ?? p.unit, category: e.category ?? p.category, description: e.description ?? p.description, price: state.prices[p.id], promo: e.promo === undefined ? (p.from ? p.price : null) : e.promo, stock: s };
    });
    const extra = state.newProducts.map((n) => {
      const s = state.stock.find((x) => x.id === n.id)!;
      return { ...n, icon: products[0].icon, promo: null as number | null, stock: s };
    });
    return [...extra, ...base];
  }, [state.productEdits, state.stock, state.prices, state.newProducts]);
}
type Row = ReturnType<typeof useCatalog>[number];

/* ====================== 5. Produtos ====================== */
export function ProductsPage() {
  const { state } = useAdmin();
  const rows = useCatalog();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("todos");
  const [brand, setBrand] = useState("todas");
  const [cat, setCat] = useState("todas");
  const [edit, setEdit] = useState<string | "novo" | null>(null);
  const brands = [...new Set(state.stock.map((s) => s.brand))];
  const list = state.demo === "vazio" ? [] : rows.filter((r) => (!q || norm(r.name).includes(norm(q))) && (status === "todos" || (status === "ativo") === r.stock.active) && (brand === "todas" || r.stock.brand === brand) && (cat === "todas" || r.category === cat));
  const filtered = q || status !== "todos" || brand !== "todas" || cat !== "todas";
  const loading = state.demo === "carregando";
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Produtos" description="O que aparece no app e no site. Preço, promoção, foto e destaque saem daqui." actions={<DeskButton icon={Plus} onClick={() => setEdit("novo")}>Novo produto</DeskButton>} />
      <div className="flex flex-wrap items-end gap-3">
        <div className="relative w-full max-w-[300px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar produto pelo nome" placeholder="Buscar pelo nome" className={cn(inputClass, "pl-9")} />
        </div>
        <Select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-[150px]">
          <option value="todos">Todos os status</option><option value="ativo">Ativos</option><option value="inativo">Inativos</option>
        </Select>
        <Select aria-label="Marca" value={brand} onChange={(e) => setBrand(e.target.value)} className="w-[160px]">
          <option value="todas">Todas as marcas</option>{brands.map((b) => <option key={b}>{b}</option>)}
        </Select>
        <Select aria-label="Categoria" value={cat} onChange={(e) => setCat(e.target.value)} className="w-[190px]">
          <option value="todas">Todas as categorias</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </Select>
        <span className="ml-auto text-[14px] text-text-secondary">{loading ? "Carregando…" : `${list.length} de ${rows.length} produtos`}</span>
      </div>
      <Card pad={false}>
        {!loading && !list.length ? (
          <Empty pose="com-a-caixa" title={state.demo === "vazio" ? "Nenhum produto cadastrado" : "Nada com esses filtros"} action={state.demo === "vazio" ? <DeskButton icon={Plus} onClick={() => setEdit("novo")}>Cadastrar o primeiro</DeskButton> : filtered ? <DeskButton variant="secondary" onClick={() => { setQ(""); setStatus("todos"); setBrand("todas"); setCat("todas"); }}>Limpar filtros</DeskButton> : undefined}>
            {state.demo === "vazio" ? "Cadastre um produto e ele aparece no app e no site assim que ficar ativo." : "Tente outra busca ou tire um dos filtros."}
          </Empty>
        ) : (
          <Table caption="Produtos" head={["Produto", "Categoria", "Marca", { label: "Preço", align: "right" }, { label: "Estoque", align: "right" }, "Status", { label: "", align: "right" }]}>
            {loading ? <SkeletonRows cols={7} /> : list.map((r) => (
              <tr key={r.id} className="hover:bg-surface-sunken">
                <td>
                  <span className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface-sunken"><r.icon className="size-5 text-brand-wine" aria-hidden /></span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-bold">{r.name}{r.stock.featured && <Star className="size-3.5 fill-brand-yellow text-brand-yellow" aria-label="Em destaque" />}</span>
                      <span className="block text-[12px] text-text-secondary">{r.unit} · /{r.stock.slug}</span>
                    </span>
                  </span>
                </td>
                <td>{catLabel(r.category)}</td>
                <td>{r.stock.brand}</td>
                <td className="text-right tabular-nums">
                  {r.promo ? <><span className="block font-bold text-brand-wine">{money(r.promo)}</span><span className="block text-[12px] text-text-secondary line-through">{money(r.price)}</span></> : <span className="font-bold">{money(r.price)}</span>}
                </td>
                <td className={cn("text-right tabular-nums", r.stock.qty < r.stock.min && "font-bold text-text-danger")}>{r.stock.qty}</td>
                <td><Pill tone={r.stock.active ? "success" : "neutral"}>{r.stock.active ? "Ativo" : "Inativo"}</Pill></td>
                <td className="text-right"><DeskButton variant="ghost" icon={Pencil} className="h-8 px-2.5 text-[13px]" onClick={() => setEdit(r.id)}>Editar</DeskButton></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <ProductModal id={edit} rows={rows} onClose={() => setEdit(null)} />
    </div>
  );
}

function ProductModal({ id, rows, onClose }: { id: string | "novo" | null; rows: Row[]; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const r = rows.find((x) => x.id === id);
  const novo = id === "novo";
  const [f, setF] = useState({ name: "", slug: "", price: "", promo: "", unit: "", category: "mercearia", brand: "Veloz", description: "", featured: false, active: true });
  const [tried, setTried] = useState(false);
  useEffect(() => {
    setTried(false);
    if (r) setF({ name: r.name, slug: r.stock.slug, price: fmtInput(r.price), promo: r.promo ? fmtInput(r.promo) : "", unit: r.unit, category: r.category, brand: r.stock.brand, description: r.description, featured: r.stock.featured, active: r.stock.active });
    else if (novo) setF({ name: "", slug: "", price: "", promo: "", unit: "", category: "mercearia", brand: "Veloz", description: "", featured: false, active: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const price = parseMoney(f.price);
  const promo = f.promo ? parseMoney(f.promo) : null;
  const err = {
    name: !f.name.trim() ? "Escreva o nome do produto." : undefined,
    price: !(price > 0) ? "Informe um preço maior que zero." : undefined,
    promo: promo !== null && !(promo > 0 && promo < price) ? "A promoção precisa ser menor que o preço." : undefined,
    unit: !f.unit.trim() ? "Ex.: 1 kg, 500 g, 12 un." : undefined,
  };
  const ok = !Object.values(err).some(Boolean);
  const up = (k: keyof typeof f, v: string | boolean) => setF((x) => ({ ...x, [k]: v, ...(k === "name" && (novo || x.slug === slugify(x.name)) ? { slug: slugify(String(v)) } : {}) }));
  const save = () => {
    setTried(true);
    if (!ok) return;
    const stockPatch = { brand: f.brand, featured: f.featured, active: f.active, slug: f.slug || slugify(f.name) };
    if (novo) {
      const nid = `novo-${Date.now()}`;
      set({
        newProducts: [{ id: nid, name: f.name.trim(), unit: f.unit.trim(), category: f.category, description: f.description, price }, ...state.newProducts],
        stock: [{ id: nid, qty: 0, min: 10, ...stockPatch }, ...state.stock],
        prices: { ...state.prices, [nid]: price },
      });
      log("Cadastrou o produto", f.name.trim());
      toast({ message: `${f.name.trim()} cadastrado. Lance a entrada no Estoque para ele aparecer à venda.`, duration: 3200 });
    } else if (r) {
      const isNew = state.newProducts.some((n) => n.id === r.id);
      set({
        prices: { ...state.prices, [r.id]: price },
        stock: state.stock.map((s) => (s.id === r.id ? { ...s, ...stockPatch } : s)),
        ...(isNew
          ? { newProducts: state.newProducts.map((n) => (n.id === r.id ? { ...n, name: f.name.trim(), unit: f.unit.trim(), category: f.category, description: f.description, price } : n)) }
          : { productEdits: { ...state.productEdits, [r.id]: { name: f.name.trim(), unit: f.unit.trim(), category: f.category, description: f.description, promo } } }),
      });
      if (price !== r.price) log(`Mudou o preço de ${money(r.price)} para ${money(price)}`, f.name.trim());
      else if (promo !== r.promo) log(promo ? `Mudou a promoção para ${money(promo)}${r.promo ? ` (era ${money(r.promo)})` : ""}` : "Tirou a promoção", f.name.trim());
      else log("Editou o produto", f.name.trim());
      toast({ message: "Produto salvo. O app e o site mostram a mudança na hora.", duration: 2600 });
    }
    onClose();
  };
  const bad = (k: keyof typeof err) => (tried ? err[k] : undefined);
  return (
    <Modal open={!!id && (novo || !!r)} onClose={onClose} size="lg" title={novo ? "Novo produto" : `Editar ${r?.name ?? ""}`} footer={<><DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton><DeskButton onClick={save}>{novo ? "Cadastrar" : "Salvar"}</DeskButton></>}>
      <div className="grid gap-5 md:grid-cols-[1fr_220px]">
        <div className="grid gap-4 sm:grid-cols-2">
          <DeskField label="Nome" error={bad("name")} className="sm:col-span-2">
            {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("name")} value={f.name} onChange={(e) => up("name", e.target.value)} className={inputClass} />}
          </DeskField>
          <DeskField label="Endereço no site" hint={`aveloz.exemplo/produto/${f.slug || "…"}`} className="sm:col-span-2">
            {(i, d) => <input id={i} aria-describedby={d} value={f.slug} onChange={(e) => up("slug", slugify(e.target.value))} className={inputClass} />}
          </DeskField>
          <DeskField label="Preço (R$)" error={bad("price")}>
            {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("price")} inputMode="decimal" value={f.price} onChange={(e) => up("price", e.target.value)} className={inputClass} />}
          </DeskField>
          <DeskField label="Preço promocional (opcional)" error={bad("promo")}>
            {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("promo")} inputMode="decimal" value={f.promo} onChange={(e) => up("promo", e.target.value)} placeholder="Sem promoção" className={inputClass} />}
          </DeskField>
          <DeskField label="Unidade" error={bad("unit")}>
            {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("unit")} value={f.unit} onChange={(e) => up("unit", e.target.value)} className={inputClass} />}
          </DeskField>
          <DeskField label="Marca">
            {(i) => <Select id={i} value={f.brand} onChange={(e) => up("brand", e.target.value)}>{["Veloz", "Bom Grão", "Do Campo", "Serra Azul"].map((b) => <option key={b}>{b}</option>)}</Select>}
          </DeskField>
          <DeskField label="Categoria" className="sm:col-span-2">
            {(i) => <Select id={i} value={f.category} onChange={(e) => up("category", e.target.value)}>{categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</Select>}
          </DeskField>
          <DeskField label="Descrição" className="sm:col-span-2">
            {(i) => <textarea id={i} value={f.description} onChange={(e) => up("description", e.target.value)} className={textareaClass} />}
          </DeskField>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-[14px] font-bold">Foto</p>
            <button type="button" onClick={() => toast({ message: "No protótipo a foto não é enviada. O ícone da categoria fica no lugar.", duration: 3000 })} className="mt-1.5 flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-border-field text-[14px] font-bold text-text-secondary hover:bg-surface-sunken">
              {r ? <r.icon className="size-12 text-brand-wine" aria-hidden /> : <ImagePlus className="size-8" aria-hidden />}
              Trocar foto
            </button>
          </div>
          <label className="flex items-center gap-2.5 text-[14px] font-bold"><input type="checkbox" checked={f.active} onChange={(e) => up("active", e.target.checked)} className="size-4 accent-[#8E131F]" />Ativo (à venda)</label>
          <label className="flex items-center gap-2.5 text-[14px] font-bold"><input type="checkbox" checked={f.featured} onChange={(e) => up("featured", e.target.checked)} className="size-4 accent-[#8E131F]" />Em destaque na vitrine</label>
        </div>
      </div>
    </Modal>
  );
}

/* ====================== 6. Categorias ====================== */
export function CategoriesPage() {
  const { state } = useAdmin();
  const rows = useCatalog();
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<string | "nova" | null>(null);
  const tops = [...state.catTree.filter((c) => !c.parent)].sort((a, b) => a.order - b.order);
  const kids = (id: string) => state.catTree.filter((c) => c.parent === id).sort((a, b) => a.order - b.order);
  const hit = (c: CatNode) => !q || norm(c.name).includes(norm(q));
  const visible = tops.filter((t) => hit(t) || kids(t.id).some(hit));
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Categorias" description="A árvore que organiza o app e o site. A ordem aqui é a ordem das abas." actions={<DeskButton icon={Plus} onClick={() => setEdit("nova")}>Nova categoria</DeskButton>} />
      <div className="relative w-full max-w-[300px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar categoria" placeholder="Buscar categoria" className={cn(inputClass, "pl-9")} />
      </div>
      <Card pad={false}>
        {visible.length ? (
          <ul role="tree" aria-label="Categorias" className="divide-y divide-border-divider">
            {visible.map((t) => {
              const sub = kids(t.id).filter((k) => !q || hit(t) || hit(k));
              const count = rows.filter((r) => r.category === t.id).length;
              return (
                <li key={t.id} role="treeitem" aria-expanded={sub.length ? true : undefined} aria-selected={false}>
                  <div className="flex items-center gap-3 px-5 py-3">
                    <span className="flex size-7 items-center justify-center rounded-pill bg-surface-sunken text-[13px] font-black tabular-nums">{t.order}</span>
                    <span className="flex-1 font-extrabold">{t.name}</span>
                    <span className="text-[13px] text-text-secondary">{count} {count === 1 ? "produto" : "produtos"}</span>
                    <DeskButton variant="ghost" icon={Pencil} className="h-8 px-2.5 text-[13px]" onClick={() => setEdit(t.id)}>Editar</DeskButton>
                  </div>
                  {sub.length > 0 && (
                    <ul role="group" className="pb-2">
                      {sub.map((k) => (
                        <li key={k.id} role="treeitem" aria-selected={false} className="flex items-center gap-3 py-1.5 pl-[68px] pr-5">
                          <span aria-hidden className="h-px w-4 bg-border-field" />
                          <span className="flex-1">
                            <span className="block text-[14px] font-bold">{k.name}</span>
                            {k.description && <span className="block text-[12px] text-text-secondary">{k.description}</span>}
                          </span>
                          <DeskButton variant="ghost" icon={Pencil} className="h-8 px-2.5 text-[13px]" onClick={() => setEdit(k.id)}>Editar</DeskButton>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <Empty title="Nenhuma categoria com esse nome" action={<DeskButton variant="secondary" onClick={() => setQ("")}>Limpar busca</DeskButton>} />
        )}
      </Card>
      <CategoryModal id={edit} onClose={() => setEdit(null)} />
    </div>
  );
}

function CategoryModal({ id, onClose }: { id: string | "nova" | null; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const c = state.catTree.find((x) => x.id === id);
  const [f, setF] = useState({ name: "", parent: "", description: "", order: 1 });
  const [tried, setTried] = useState(false);
  useEffect(() => {
    setTried(false);
    setF(c ? { name: c.name, parent: c.parent ?? "", description: c.description, order: c.order } : { name: "", parent: "", description: "", order: state.catTree.filter((x) => !x.parent).length + 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const hasKids = c ? state.catTree.some((x) => x.parent === c.id) : false;
  const err = !f.name.trim() ? "Escreva o nome da categoria." : undefined;
  return (
    <Modal
      open={!!id}
      onClose={onClose}
      title={c ? `Editar ${c.name}` : "Nova categoria"}
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton>
          <DeskButton
            onClick={() => {
              setTried(true);
              if (err) return;
              const node: CatNode = { id: c?.id ?? `cat-${Date.now()}`, name: f.name.trim(), parent: f.parent || null, description: f.description, order: f.order };
              set({ catTree: c ? state.catTree.map((x) => (x.id === c.id ? node : x)) : [...state.catTree, node] });
              log(c ? "Editou a categoria" : "Criou a categoria", node.name);
              toast({ message: c ? "Categoria salva." : `${node.name} criada.`, duration: 2400 });
              onClose();
            }}
          >
            Salvar
          </DeskButton>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
        <DeskField label="Nome" error={tried ? err : undefined}>
          {(i, d) => <input id={i} aria-describedby={d} aria-invalid={tried && !!err} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inputClass} />}
        </DeskField>
        <DeskField label="Ordem">
          {(i) => <input id={i} type="number" min={1} value={f.order} onChange={(e) => setF({ ...f, order: Math.max(1, Number(e.target.value)) })} className={inputClass} />}
        </DeskField>
        <DeskField label="Dentro de" hint={hasKids ? "Tem subcategorias, então fica como principal." : "Deixe em principal para virar uma aba."} className="sm:col-span-2">
          {(i, d) => (
            <Select id={i} aria-describedby={d} disabled={hasKids} value={f.parent} onChange={(e) => setF({ ...f, parent: e.target.value })}>
              <option value="">Nenhuma (categoria principal)</option>
              {state.catTree.filter((x) => !x.parent && x.id !== c?.id).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </Select>
          )}
        </DeskField>
        <DeskField label="Descrição (opcional)" className="sm:col-span-2">
          {(i) => <textarea id={i} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className={textareaClass} />}
        </DeskField>
        <div className="sm:col-span-2">
          <p className="text-[14px] font-bold">Imagem da aba</p>
          <button type="button" onClick={() => toast({ message: "No protótipo a imagem não é enviada.", duration: 2400 })} className="mt-1.5 flex h-20 w-full items-center justify-center gap-2 rounded-md border-2 border-dashed border-border-field text-[14px] font-bold text-text-secondary hover:bg-surface-sunken">
            <ImagePlus className="size-5" aria-hidden />Escolher imagem
          </button>
        </div>
      </div>
    </Modal>
  );
}

/* ====================== 7. Estoque ====================== */
const moveReasons = ["Entrada de fornecedor", "Contagem do estoque", "Avaria", "Validade vencida", "Outro motivo"];

export function StockPage() {
  const { state } = useAdmin();
  const rows = useCatalog();
  const [onlyLow, setOnlyLow] = useState(false);
  const [q, setQ] = useState("");
  const [adjust, setAdjust] = useState<string | null>(null);
  const [hist, setHist] = useState<string | null>(null);
  const low = state.demo === "baixo" || onlyLow;
  const lowCount = rows.filter((r) => r.stock.active && r.stock.qty < r.stock.min).length;
  const list = rows.filter((r) => (!q || norm(r.name).includes(norm(q))) && (!low || r.stock.qty < r.stock.min)).sort((a, b) => a.stock.qty / Math.max(1, a.stock.min) - b.stock.qty / Math.max(1, b.stock.min));
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Estoque" description="Saldo de cada produto. Todo ajuste pede um motivo e fica no histórico." />
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-[300px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar produto no estoque" placeholder="Buscar produto" className={cn(inputClass, "pl-9")} />
        </div>
        <button type="button" aria-pressed={low} onClick={() => setOnlyLow(!onlyLow)} className={cn("flex h-9 items-center gap-2 rounded-pill px-3.5 text-[14px] font-bold ring-1 ring-inset", low ? "bg-status-danger-tint text-text-danger ring-status-danger" : "bg-surface-base ring-border-divider hover:bg-surface-sunken")}>
          <AlertTriangle className="size-4" aria-hidden />Abaixo do mínimo · {lowCount}
        </button>
      </div>
      <Card pad={false}>
        {list.length ? (
          <Table caption="Estoque" head={["Produto", { label: "Saldo", align: "right" }, { label: "Mínimo", align: "right" }, "Nível", "Situação", { label: "", align: "right" }]}>
            {list.map((r) => {
              const ratio = Math.min(1, r.stock.qty / (r.stock.min * 2));
              const under = r.stock.qty < r.stock.min;
              return (
                <tr key={r.id} className="hover:bg-surface-sunken">
                  <td><span className="font-bold">{r.name}</span><span className="block text-[12px] text-text-secondary">{r.unit}</span></td>
                  <td className="text-right text-[16px] font-extrabold tabular-nums">{r.stock.qty}</td>
                  <td className="text-right tabular-nums">{r.stock.min}</td>
                  <td className="w-[160px]">
                    <span className="relative block h-2 rounded-pill bg-surface-sunken" aria-hidden>
                      <motion.span className={cn("absolute inset-y-0 left-0 rounded-pill", under ? "bg-status-danger" : "bg-status-success")} initial={{ width: 0 }} animate={{ width: `${ratio * 100}%` }} transition={{ duration: 0.5 }} />
                      <span className="absolute -top-1 bottom-[-4px] left-1/2 w-0.5 bg-brand-graphite/40" />
                    </span>
                  </td>
                  <td>
                    {!r.stock.active ? <Pill>Inativo</Pill> : r.stock.qty === 0 ? <Pill tone="danger" icon={AlertTriangle}>Zerado</Pill> : under ? <Pill tone="warning" icon={AlertTriangle}>Repor</Pill> : <Pill tone="success">Ok</Pill>}
                  </td>
                  <td className="text-right">
                    <span className="inline-flex gap-1">
                      <DeskButton variant="ghost" icon={History} className="h-8 px-2.5 text-[13px]" onClick={() => setHist(r.id)}>Histórico</DeskButton>
                      <DeskButton variant="secondary" className="h-8 px-3 text-[13px]" onClick={() => setAdjust(r.id)}>Ajustar</DeskButton>
                    </span>
                  </td>
                </tr>
              );
            })}
          </Table>
        ) : (
          <Empty pose="guepardo-de-bone-vermelho-fazendo-joinha" title={low ? "Tudo acima do mínimo" : "Nenhum produto com esse nome"}>{low ? "Nenhum produto precisa de reposição agora." : undefined}</Empty>
        )}
      </Card>
      <AdjustModal id={adjust} rows={rows} onClose={() => setAdjust(null)} />
      <MovesModal id={hist} rows={rows} onClose={() => setHist(null)} />
    </div>
  );
}

function AdjustModal({ id, rows, onClose }: { id: string | null; rows: Row[]; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const r = rows.find((x) => x.id === id);
  const [kind, setKind] = useState<"entrada" | "saida" | "contagem">("entrada");
  const [qty, setQty] = useState(0);
  const [reason, setReason] = useState("");
  const [other, setOther] = useState("");
  const [min, setMin] = useState(0);
  const [tried, setTried] = useState(false);
  useEffect(() => {
    setKind("entrada"); setQty(0); setReason(""); setOther(""); setTried(false); setMin(r?.stock.min ?? 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (!r) return <Modal open={false} onClose={onClose} title=""><span /></Modal>;
  const after = kind === "entrada" ? r.stock.qty + qty : kind === "saida" ? Math.max(0, r.stock.qty - qty) : qty;
  const delta = after - r.stock.qty;
  const why = reason === "Outro motivo" ? other.trim() : reason;
  const errs = { qty: kind !== "contagem" && qty <= 0 ? "Informe a quantidade." : kind === "saida" && qty > r.stock.qty ? `O saldo é ${r.stock.qty}.` : undefined, reason: !why ? "Diga o motivo do ajuste." : undefined };
  return (
    <Modal
      open
      onClose={onClose}
      title={`Ajustar ${r.name}`}
      subtitle={`Saldo atual: ${r.stock.qty}`}
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton>
          <DeskButton
            onClick={() => {
              setTried(true);
              if (errs.qty || errs.reason) return;
              const m: Move = { at: "Hoje, 12:10", by: state.role === "equipe" ? "Diego" : state.role === "admin" ? "Jorge" : "Paula", delta, reason: why };
              set({ stock: state.stock.map((s) => (s.id === r.id ? { ...s, qty: after, min } : s)), moves: { ...state.moves, [r.id]: [m, ...(state.moves[r.id] ?? [])] } });
              log(`Ajustou o estoque de ${r.stock.qty} para ${after} (${why})`, r.name);
              toast({ message: `Estoque de ${r.name} agora é ${after}.`, duration: 2400 });
              onClose();
            }}
          >
            Salvar ajuste
          </DeskButton>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div role="radiogroup" aria-label="Tipo de ajuste" className="grid grid-cols-3 gap-2">
          {([["entrada", "Entrada"], ["saida", "Saída"], ["contagem", "Contagem"]] as const).map(([k, l]) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={cn("h-10 rounded-sm text-[14px] font-bold ring-inset", kind === k ? "bg-brand-graphite text-white" : "ring-1 ring-border-field hover:bg-surface-sunken")}>{l}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <DeskField label={kind === "contagem" ? "Quantidade contada" : "Quantidade"} error={tried ? errs.qty : undefined}>
            {(i, d) => <input id={i} aria-describedby={d} aria-invalid={tried && !!errs.qty} type="number" min={0} value={qty} onChange={(e) => setQty(Math.max(0, Number(e.target.value)))} className={inputClass} />}
          </DeskField>
          <DeskField label="Mínimo para alerta">
            {(i) => <input id={i} type="number" min={0} value={min} onChange={(e) => setMin(Math.max(0, Number(e.target.value)))} className={inputClass} />}
          </DeskField>
        </div>
        <DeskField label="Motivo" error={tried && reason !== "Outro motivo" ? errs.reason : undefined}>
          {(i, d) => <Select id={i} aria-describedby={d} aria-invalid={tried && !reason} value={reason} onChange={(e) => setReason(e.target.value)}><option value="">Escolha um motivo</option>{moveReasons.map((m) => <option key={m}>{m}</option>)}</Select>}
        </DeskField>
        {reason === "Outro motivo" && (
          <DeskField label="Qual?" error={tried ? errs.reason : undefined}>
            {(i, d) => <input id={i} aria-describedby={d} value={other} onChange={(e) => setOther(e.target.value)} className={inputClass} />}
          </DeskField>
        )}
        <p className="rounded-sm bg-surface-sunken px-3 py-2.5 text-[14px]">
          Fica <strong className="tabular-nums">{after}</strong> ({delta >= 0 ? "+" : ""}{delta}).{after < min && <span className="font-bold text-text-danger"> Abaixo do mínimo.</span>}
        </p>
      </div>
    </Modal>
  );
}

function MovesModal({ id, rows, onClose }: { id: string | null; rows: Row[]; onClose: () => void }) {
  const { state } = useAdmin();
  const r = rows.find((x) => x.id === id);
  const list = (id && state.moves[id]) || [];
  return (
    <Modal open={!!r} onClose={onClose} title={`Histórico de ${r?.name ?? ""}`} subtitle={r && `Saldo atual: ${r.stock.qty}`} footer={<DeskButton variant="secondary" onClick={onClose}>Fechar</DeskButton>}>
      {list.length ? (
        <ul className="divide-y divide-border-divider">
          {list.map((m, i) => (
            <li key={i} className="flex items-center gap-3 py-2.5">
              <span className={cn("w-12 text-right text-[16px] font-extrabold tabular-nums", m.delta > 0 ? "text-status-success" : m.delta < 0 ? "text-text-danger" : "text-text-secondary")}>{m.delta > 0 ? `+${m.delta}` : m.delta}</span>
              <span className="flex-1"><span className="block text-[14px] font-bold">{m.reason}</span><span className="block text-[12px] text-text-secondary">{m.at} · {m.by}</span></span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-4 text-[14px] text-text-secondary">Sem movimentações nos últimos 30 dias.</p>
      )}
    </Modal>
  );
}

/* ====================== 8. Cupons ====================== */
const kindLabel = { pct: "Porcentagem", valor: "Valor fixo", frete: "Frete grátis" };
const blank = { code: "", kind: "pct" as Coupon["kind"], value: "10", min: "0", until: "31/12/2026", limit: "1", first: false, campaign: "", scope: "Loja toda" };

export function CouponsPage() {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const [f, setF] = useState(blank);
  const [tried, setTried] = useState(false);
  const code = f.code.trim().toUpperCase();
  const err = {
    code: !/^[A-Z0-9]{4,15}$/.test(code) ? "Use de 4 a 15 letras ou números, sem espaço." : state.coupons.some((c) => c.code === code) ? "Esse código já existe." : undefined,
    value: f.kind !== "frete" && !(Number(f.value) > 0) ? "Informe o desconto." : f.kind === "pct" && Number(f.value) > 50 ? "Até 50%." : undefined,
    until: !/^\d{2}\/\d{2}\/\d{4}$/.test(f.until) ? "Use dd/mm/aaaa." : undefined,
  };
  const bad = (k: keyof typeof err) => (tried ? err[k] : undefined);
  const describe = (c: Pick<Coupon, "kind" | "value" | "min">) => `${c.kind === "pct" ? `${c.value}% off` : c.kind === "valor" ? `${money(c.value)} off` : "Frete grátis"}${c.min ? ` acima de ${money(c.min)}` : ""}`;
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Cupons" description="Crie, pause e acompanhe o uso. O cliente digita o código no carrinho." />
      <div className="grid gap-4 xl:grid-cols-[380px_1fr]">
        <Card title="Novo cupom">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setTried(true);
              if (Object.values(err).some(Boolean)) return;
              const c: Coupon = { code, kind: f.kind, value: f.kind === "frete" ? 0 : Number(f.value), min: Number(f.min) || 0, until: f.until, limit: Number(f.limit) || 1, used: 0, first: f.first, campaign: f.campaign.trim() || "Sem campanha", scope: f.scope, active: true };
              set({ coupons: [c, ...state.coupons] });
              log(`Criou o cupom ${code}`, `Cupom ${code}`);
              toast({ message: `${code} criado e já vale no app e no site.`, duration: 2600 });
              setF(blank);
              setTried(false);
            }}
          >
            <DeskField label="Código" error={bad("code")}>
              {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("code")} value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.toUpperCase() })} placeholder="Ex.: NATAL20" className={cn(inputClass, "font-bold uppercase tracking-wide placeholder:font-normal placeholder:normal-case placeholder:tracking-normal")} />}
            </DeskField>
            <div className="grid grid-cols-2 gap-3">
              <DeskField label="Tipo">
                {(i) => <Select id={i} value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value as Coupon["kind"] })}>{Object.entries(kindLabel).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</Select>}
              </DeskField>
              <DeskField label={f.kind === "pct" ? "Desconto (%)" : "Desconto (R$)"} error={bad("value")}>
                {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("value")} disabled={f.kind === "frete"} inputMode="decimal" value={f.kind === "frete" ? "" : f.value} onChange={(e) => setF({ ...f, value: e.target.value })} className={inputClass} />}
              </DeskField>
              <DeskField label="Pedido mínimo (R$)">
                {(i) => <input id={i} inputMode="decimal" value={f.min} onChange={(e) => setF({ ...f, min: e.target.value })} className={inputClass} />}
              </DeskField>
              <DeskField label="Vale até" error={bad("until")}>
                {(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("until")} value={f.until} onChange={(e) => setF({ ...f, until: e.target.value })} className={inputClass} />}
              </DeskField>
              <DeskField label="Usos por cliente">
                {(i) => <input id={i} type="number" min={1} value={f.limit} onChange={(e) => setF({ ...f, limit: e.target.value })} className={inputClass} />}
              </DeskField>
              <DeskField label="Vale para">
                {(i) => <Select id={i} value={f.scope} onChange={(e) => setF({ ...f, scope: e.target.value })}><option>Loja toda</option>{categories.map((c) => <option key={c.id}>{c.label}</option>)}</Select>}
              </DeskField>
            </div>
            <DeskField label="Campanha (opcional)">
              {(i) => <input id={i} value={f.campaign} onChange={(e) => setF({ ...f, campaign: e.target.value })} placeholder="Ex.: Natal" className={inputClass} />}
            </DeskField>
            <label className="flex items-center gap-2.5 text-[14px] font-bold"><input type="checkbox" checked={f.first} onChange={(e) => setF({ ...f, first: e.target.checked })} className="size-4 accent-[#8E131F]" />Só na primeira compra</label>
            <p className="rounded-sm bg-surface-sunken px-3 py-2 text-[14px]">{code || "CÓDIGO"}: {describe({ kind: f.kind, value: Number(f.value) || 0, min: Number(f.min) || 0 })}</p>
            <DeskButton type="submit" icon={Plus}>Criar cupom</DeskButton>
          </form>
        </Card>
        <Card title="Cupons" pad={false}>
          <Table caption="Cupons" head={["Código", "Desconto", "Campanha", "Vale até", { label: "Usos", align: "right" }, "Situação", { label: "", align: "right" }]}>
            {state.coupons.map((c) => (
              <tr key={c.code} className="hover:bg-surface-sunken">
                <td><span className="rounded-xs bg-brand-yellow px-2 py-1 font-black tracking-wide">{c.code}</span></td>
                <td><span className="block">{describe(c)}</span><span className="block text-[12px] text-text-secondary">{c.scope}{c.first ? " · primeira compra" : ""} · {c.limit}× por cliente</span></td>
                <td>{c.campaign}</td>
                <td className="tabular-nums">{c.until}</td>
                <td className="text-right font-bold tabular-nums">{c.used}</td>
                <td><Pill tone={c.active ? "success" : "neutral"}>{c.active ? "Ativo" : "Pausado"}</Pill></td>
                <td className="text-right">
                  <DeskButton
                    variant="ghost"
                    className="h-8 px-2.5 text-[13px]"
                    onClick={() => {
                      set({ coupons: state.coupons.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)) });
                      log(`${c.active ? "Pausou" : "Reativou"} o cupom ${c.code}`, `Cupom ${c.code}`);
                      toast({ message: `${c.code} ${c.active ? "pausado" : "ativo de novo"}.`, duration: 2000 });
                    }}
                  >
                    {c.active ? "Pausar" : "Reativar"}
                  </DeskButton>
                </td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </div>
  );
}


