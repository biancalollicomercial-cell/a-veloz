"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Heart, MapPin, Search, ShoppingBag, SlidersHorizontal, Tag, Trash2, Truck, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  AccordionItem, Button, EmptyState, Float, Mascot, ProductImage, QuantityStepper, Reveal, Skeleton, SpeedStripes, StripeField, cn, ease, formatBRL, plural, useToast,
} from "@ds/components";
import { FREE_SHIPPING, OUTSIDE_CEP, TEST_COUPON, catLabel, categories, deliveryFee, faq, kpis, normalize, offers, plans, productById, products, type Product } from "../data";
import { Container, Crumbs, S, SiteProductCard } from "../Shell";
import { useCart, useSite } from "../store";

/* ====================== 1. Home ====================== */
export function HomePage() {
  const router = useRouter();
  const cesta = plans[0];
  return (
    <>
      <section className="relative overflow-hidden bg-brand-red text-white">
        <StripeField />
        <Container className="relative grid items-center gap-8 py-12 md:grid-cols-[1.2fr_1fr] md:py-16">
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="inline-flex items-center gap-2 rounded-pill bg-white/15 px-3 py-1 text-[14px] font-bold">
              <SpeedStripes size={16} animate />Entrega rápida na sua porta
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.05 }} className="mt-4 font-display-italic text-[44px] font-black leading-[46px] sm:text-[60px] sm:leading-[60px]">
              Compre online e receba em casa
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 max-w-[44ch] text-[18px] leading-7 text-white/90">
              O mercado do bairro no seu celular e no computador. Escolha, pague como preferir e receba em até 1 hora.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" className="bg-white! text-brand-red! active:bg-white/90!" onClick={() => document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth" })} trailing={<ArrowRight className="size-5" aria-hidden />}>Ver ofertas da semana</Button>
              <Button size="lg" variant="onBrand" onClick={() => router.push(`${S}/conta/planos`)}>Conhecer o plano mensal</Button>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.1 }} className="hidden justify-center md:flex">
            <Float amount={8}><Mascot pose="sacolas" size={340} /></Float>
          </motion.div>
        </Container>
      </section>

      <section aria-label="A Veloz em números" className="border-b border-border-divider bg-surface-base">
        <Container className="grid grid-cols-2 gap-y-6 py-7 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.06} className="flex items-center gap-3 px-2">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-pill bg-surface-brand"><k.icon className="size-6 text-brand-wine" aria-hidden /></span>
              <span><strong className="block font-display-italic text-[22px] font-black leading-6">{k.value}</strong><span className="text-[14px] text-text-secondary">{k.label}</span></span>
            </Reveal>
          ))}
        </Container>
      </section>

      <Container className="pt-14">
        <h2 className="font-display-italic text-[32px] font-black">Compre por categoria</h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((c, i) => {
            const items = products.filter((p) => p.category === c.id);
            const Icon = items[0]?.icon;
            return (
              <Reveal key={c.id} delay={i * 0.04}>
                <Link href={`${S}/produtos/busca?cat=${c.id}`} className="group flex flex-col items-center gap-2 rounded-lg bg-surface-base px-3 py-5 text-center shadow-1 ring-1 ring-inset ring-border-divider transition-all hover:-translate-y-0.5 hover:shadow-2">
                  <span className="flex size-16 items-center justify-center rounded-pill bg-surface-brand transition-colors group-hover:bg-brand-yellow">{Icon && <Icon className="size-8 text-brand-wine" aria-hidden />}</span>
                  <span className="text-[15px] font-extrabold">{c.label}</span>
                  <span className="text-[13px] text-text-secondary">{plural(items.length, "produto", "produtos")}</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>

      <Container className="pt-16">
        <div id="ofertas" className="flex scroll-mt-40 flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display-italic text-[32px] font-black">Preços que vão fazer você economizar <SpeedStripes size={26} /></h2>
            <p className="text-[16px] text-text-secondary">Ofertas da semana, enquanto durar o estoque.</p>
          </div>
          <Link href={`${S}/produtos/busca?ofertas=1`} className="text-[15px] font-bold underline underline-offset-4">Ver todas as ofertas</Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {offers.slice(0, 10).map((p, i) => <Reveal key={p.id} delay={(i % 5) * 0.05}><SiteProductCard p={p} /></Reveal>)}
        </div>
      </Container>

      <Container className="pt-16">
        <Reveal className="relative overflow-hidden rounded-xl bg-brand-wine p-8 text-white md:p-10">
          <div aria-hidden className="absolute -right-16 top-0 h-full w-80 -skew-x-[18deg] bg-white/[0.06]" />
          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-[14px] font-extrabold uppercase tracking-wide text-brand-yellow">Plano mensal</p>
              <h2 className="mt-1 font-display-italic text-[34px] font-black leading-10">{cesta.name}: a casa abastecida sem fazer lista</h2>
              <p className="mt-2 max-w-[52ch] text-[16px] text-white/85">{cesta.basket.join(", ")}. {cesta.benefits[0]}.</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="font-display-italic text-[40px] font-black leading-10">{formatBRL(cesta.price)}<span className="ml-1 text-[16px] font-bold not-italic">/mês</span></p>
              <Button variant="onBrand" onClick={() => router.push(`${S}/conta/planos`)}>Ver os planos</Button>
            </div>
          </div>
        </Reveal>
      </Container>

      <Container className="grid gap-10 pt-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-display-italic text-[32px] font-black">Perguntas frequentes</h2>
          <p className="mt-2 text-[16px] text-text-secondary">Não achou a sua? <Link href={`${S}/contato`} className="font-bold underline underline-offset-4">Fale com a gente</Link>.</p>
          <div className="mt-6 hidden lg:block"><Mascot pose="pensativo" size={200} /></div>
        </div>
        <div className="rounded-lg bg-surface-base px-5 shadow-1 ring-1 ring-inset ring-border-divider">
          {faq.map(([q, a], i) => <AccordionItem key={q} title={q} defaultOpen={i === 0}><p className="pb-4 text-[16px] text-text-secondary">{a}</p></AccordionItem>)}
        </div>
      </Container>

      <Container className="pt-16">
        <Reveal className="flex flex-col items-center rounded-xl bg-brand-yellow px-6 py-12 text-center">
          <h2 className="font-display-italic text-[36px] font-black leading-10 text-brand-graphite">Primeira compra? Ganhe 10% de desconto</h2>
          <p className="mt-2 text-[17px] text-brand-graphite">Use o cupom <strong className="rounded-xs bg-white px-2 py-0.5 tracking-wide">{TEST_COUPON.code}</strong> no carrinho.</p>
          <Button size="lg" className="mt-6" onClick={() => document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth" })} icon={<ShoppingBag className="size-5" aria-hidden />}>Começar a comprar</Button>
        </Reveal>
      </Container>
    </>
  );
}

/* ====================== 2. Busca de produtos ====================== */
type Range = "todos" | "ate10" | "10a30" | "acima30";
const ranges: Array<[Range, string]> = [["todos", "Qualquer preço"], ["ate10", "Até R$ 10"], ["10a30", "De R$ 10 a R$ 30"], ["acima30", "Acima de R$ 30"]];
const inRange = (p: Product, r: Range) => r === "todos" || (r === "ate10" ? p.price <= 10 : r === "10a30" ? p.price > 10 && p.price <= 30 : p.price > 30);

export function SearchPage() {
  const params = useSearchParams();
  const router = useRouter();
  const { state } = useSite();
  const q = params.get("q") ?? "";
  const [cat, setCat] = useState(params.get("cat") ?? "todas");
  const [range, setRange] = useState<Range>("todos");
  const [onlyOffers, setOnlyOffers] = useState(params.get("ofertas") === "1");
  const [sort, setSort] = useState("relevancia");
  const [term, setTerm] = useState(q);
  const [panel, setPanel] = useState(false);
  useEffect(() => {
    setCat(params.get("cat") ?? "todas");
    setOnlyOffers(params.get("ofertas") === "1");
    setTerm(params.get("q") ?? "");
    setRange("todos");
  }, [params]);
  const list = useMemo(() => {
    const t = normalize(q.trim());
    const r = products.filter((p) => (!t || normalize(p.name).includes(t) || normalize(catLabel(p.category)).includes(t)) && (cat === "todas" || p.category === cat) && inRange(p, range) && (!onlyOffers || p.from));
    if (sort === "menor") r.sort((a, b) => a.price - b.price);
    if (sort === "desconto") r.sort((a, b) => (b.from ? 1 - b.price / b.from : 0) - (a.from ? 1 - a.price / a.from : 0));
    return r;
  }, [q, cat, range, onlyOffers, sort]);
  const active = (cat !== "todas" ? 1 : 0) + (range !== "todos" ? 1 : 0) + (onlyOffers ? 1 : 0);
  const clear = () => { setCat("todas"); setRange("todos"); setOnlyOffers(false); };
  const title = q ? `Resultados para “${q}”` : cat !== "todas" ? catLabel(cat) : onlyOffers ? "Ofertas da semana" : "Todos os produtos";
  const loading = state.demo === "carregando";

  const filters = (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="text-[15px] font-extrabold">Categoria</legend>
        <div className="mt-2 flex flex-col gap-1">
          {[{ id: "todas", label: "Todas" }, ...categories].map((c) => (
            <label key={c.id} className="flex cursor-pointer items-center gap-2.5 rounded-sm px-2 py-1.5 text-[15px] hover:bg-surface-sunken">
              <input type="radio" name="cat" checked={cat === c.id} onChange={() => setCat(c.id)} className="size-4 accent-[#8E131F]" />
              <span className="flex-1">{c.label}</span>
              <span className="text-[13px] text-text-secondary">{c.id === "todas" ? products.length : products.filter((p) => p.category === c.id).length}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-[15px] font-extrabold">Preço</legend>
        <div className="mt-2 flex flex-col gap-1">
          {ranges.map(([r, l]) => (
            <label key={r} className="flex cursor-pointer items-center gap-2.5 rounded-sm px-2 py-1.5 text-[15px] hover:bg-surface-sunken">
              <input type="radio" name="preco" checked={range === r} onChange={() => setRange(r)} className="size-4 accent-[#8E131F]" />{l}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-2.5 text-[15px] font-bold"><input type="checkbox" checked={onlyOffers} onChange={(e) => setOnlyOffers(e.target.checked)} className="size-4 accent-[#8E131F]" />Só ofertas</label>
      {active > 0 && <Button variant="secondary" size="sm" onClick={clear}>Limpar filtros</Button>}
    </div>
  );

  return (
    <Container>
      <Crumbs items={[["Início", ""], ["Busca"]]} />
      <form className="mt-4 flex max-w-[640px] gap-2" onSubmit={(e) => { e.preventDefault(); router.push(`${S}/produtos/busca?q=${encodeURIComponent(term.trim())}${cat !== "todas" ? `&cat=${cat}` : ""}`); }}>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-text-secondary" aria-hidden />
          <input value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Buscar produtos" placeholder="O que você procura?" className="h-12 w-full rounded-md bg-surface-base pl-12 pr-10 text-[16px] outline-none ring-1 ring-inset ring-border-field focus:ring-2 focus:ring-brand-wine" />
          {term && <button type="button" onClick={() => { setTerm(""); router.push(`${S}/produtos/busca${cat !== "todas" ? `?cat=${cat}` : ""}`); }} aria-label="Limpar busca" className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-pill hover:bg-surface-sunken"><X className="size-4" aria-hidden /></button>}
        </div>
        <Button type="submit">Buscar</Button>
      </form>
      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside aria-label="Filtros" className="hidden lg:block">{filters}</aside>
        <section aria-live="polite">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display-italic text-[30px] font-black leading-9">{title}</h1>
              <p className="text-[15px] text-text-secondary">{loading ? "Buscando..." : plural(list.length, "produto encontrado", "produtos encontrados")}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" className="lg:hidden" icon={<SlidersHorizontal className="size-4" aria-hidden />} onClick={() => setPanel(!panel)} aria-expanded={panel}>Filtros{active ? ` · ${active}` : ""}</Button>
              <label className="flex items-center gap-2 text-[14px] font-bold">Ordenar
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-sm bg-surface-base px-3 text-[15px] font-normal ring-1 ring-inset ring-border-field">
                  <option value="relevancia">Mais relevantes</option><option value="menor">Menor preço</option><option value="desconto">Maior desconto</option>
                </select>
              </label>
            </div>
          </div>
          <AnimatePresence>{panel && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden"><div className="mt-4 rounded-lg bg-surface-base p-4 ring-1 ring-inset ring-border-divider">{filters}</div></motion.div>}</AnimatePresence>
          {active > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Filtros ativos">
              {cat !== "todas" && <FilterChip label={catLabel(cat)} onRemove={() => setCat("todas")} />}
              {range !== "todos" && <FilterChip label={ranges.find((r) => r[0] === range)![1]} onRemove={() => setRange("todos")} />}
              {onlyOffers && <FilterChip label="Só ofertas" onRemove={() => setOnlyOffers(false)} />}
            </ul>
          )}
          {loading ? (
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4" aria-hidden>
              {Array.from({ length: 8 }).map((_, i) => <div key={i} className="rounded-lg bg-surface-base p-3"><Skeleton className="aspect-square w-full" /><Skeleton className="mt-3 h-4 w-4/5" /><Skeleton className="mt-2 h-3 w-2/5" /><Skeleton className="mt-4 h-6 w-1/2" /></div>)}
            </div>
          ) : list.length ? (
            <motion.div layout className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence initial={false}>{list.map((p) => <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}><SiteProductCard p={p} /></motion.div>)}</AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-6 rounded-lg bg-surface-base ring-1 ring-inset ring-border-divider">
              <EmptyState pose="pensativo" title="Não achamos nada assim" action={active ? <Button block onClick={clear}>Limpar filtros</Button> : <Button block onClick={() => router.push(`${S}/produtos/busca`)}>Ver todos os produtos</Button>}>
                {active ? "Tire um dos filtros para ver mais produtos." : `Confira a grafia de “${q}” ou tente uma palavra mais curta, como “café” ou “leite”.`}
              </EmptyState>
            </div>
          )}
        </section>
      </div>
    </Container>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <li>
      <button type="button" onClick={onRemove} className="flex h-9 items-center gap-1.5 rounded-pill bg-brand-graphite px-3 text-[14px] font-bold text-white" aria-label={`Tirar filtro ${label}`}>
        {label}<X className="size-3.5" aria-hidden />
      </button>
    </li>
  );
}

/* ====================== 3. Produto ====================== */
export function ProductPage({ id }: { id: string }) {
  const p = products.find((x) => x.id === id);
  const { state, qty, set, dispatch } = useSite();
  const toast = useToast();
  const [n, setN] = useState(1);
  const router = useRouter();
  if (!p)
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-[560px] rounded-xl bg-surface-base py-6 text-center shadow-1 ring-1 ring-inset ring-border-divider">
          <EmptyState pose="pensativo" title="Produto não encontrado" action={<Button block onClick={() => router.push(`${S}/produtos/busca`)}>Ver todos os produtos</Button>}>
            Esse link pode estar antigo ou o produto saiu da loja. Busque pelo nome ou veja as ofertas da semana.
          </EmptyState>
        </div>
      </Container>
    );
  const inCart = state.cart[p.id] ?? 0;
  const fav = state.favorites.includes(p.id);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  return (
    <Container>
      <Crumbs items={[["Início", ""], [catLabel(p.category), `/produtos/busca?cat=${p.category}`], [p.name]]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease }} className="relative">
          <ProductImage icon={p.icon} name={p.name} iconSize={140} className="rounded-xl" />
          {p.from && <span className="absolute left-5 top-5 rounded-sm bg-brand-yellow px-3 py-1 text-[16px] font-black text-brand-graphite">Economize {formatBRL(p.from - p.price)}</span>}
          <p className="mt-2 text-center text-[13px] text-text-secondary">Foto ilustrativa. As fotos reais dos produtos chegam depois.</p>
        </motion.div>
        <div>
          <p className="text-[14px] font-bold uppercase tracking-wide text-brand-wine">{catLabel(p.category)}</p>
          <h1 className="mt-1 font-display-italic text-[38px] font-black leading-[42px]">{p.name}</h1>
          <p className="mt-1 text-[16px] text-text-secondary">{p.unit}</p>
          <div className="mt-5 flex items-end gap-4">
            <div>
              {p.from && <s className="block text-[16px] text-text-secondary"><span className="sr-only">De </span>{formatBRL(p.from)}</s>}
              <p className="font-display-italic text-[48px] font-black leading-[48px]"><span className="sr-only">Por </span>{formatBRL(p.price)}</p>
            </div>
            <SpeedStripes size={34} className="mb-2" />
          </div>
          {p.unitPrice && <p className="mt-1 text-[15px] text-text-secondary">{p.unitPrice}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper value={n} onChange={(v) => setN(Math.max(1, v))} min={1} itemName={p.name} />
            <Button size="lg" className="flex-1" icon={<ShoppingBag className="size-5" aria-hidden />} onClick={() => { qty(p.id, inCart + n); set({ drawer: true }); }}>
              Adicionar {formatBRL(p.price * n)}
            </Button>
            <button type="button" onClick={() => { dispatch({ type: "fav", id: p.id }); toast({ message: fav ? "Tirado dos favoritos." : "Salvo nos favoritos.", duration: 1600 }); }} aria-pressed={fav} aria-label={fav ? "Tirar dos favoritos" : "Salvar nos favoritos"} className="flex size-[52px] items-center justify-center rounded-md ring-[1.5px] ring-inset ring-brand-graphite hover:bg-surface-sunken">
              <motion.span key={String(fav)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}><Heart className={cn("size-6", fav && "fill-brand-red text-brand-red")} aria-hidden /></motion.span>
            </button>
          </div>
          {inCart > 0 && <p className="mt-3 flex items-center gap-1.5 text-[15px] font-bold text-text-success"><Check className="size-4" aria-hidden />{plural(inCart, "unidade", "unidades")} no carrinho</p>}
          <ul className="mt-6 grid gap-2 rounded-lg bg-surface-base p-4 text-[15px] ring-1 ring-inset ring-border-divider">
            <li className="flex items-center gap-2.5"><Truck className="size-5 text-brand-wine" aria-hidden />Entrega rápida em até 1 hora por {formatBRL(deliveryFee.rapida)}. Grátis acima de {formatBRL(FREE_SHIPPING)}.</li>
            <li className="flex items-center gap-2.5"><MapPin className="size-5 text-brand-wine" aria-hidden />Ou retire na loja da Av. dos Ipês, sem custo.</li>
          </ul>
          <section className="mt-8">
            <h2 className="text-[20px] font-extrabold">Sobre o produto</h2>
            <p className="mt-2 text-[16px] leading-7">{p.description}</p>
            <dl className="mt-4 divide-y divide-border-divider rounded-md ring-1 ring-inset ring-border-divider">
              {p.info.map(([k, v]) => <div key={k} className="flex justify-between gap-4 px-4 py-2.5 text-[15px]"><dt className="text-text-secondary">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}
            </dl>
          </section>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display-italic text-[28px] font-black">Combina com</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((r) => <SiteProductCard key={r.id} p={r} />)}</div>
        </section>
      )}
    </Container>
  );
}

/* ====================== 5. Carrinho ====================== */
export function CartPage() {
  const { state, set, qty } = useSite();
  const router = useRouter();
  const toast = useToast();
  const c = useCart();
  const [cep, setCep] = useState(state.cep ?? "");
  const [cepErr, setCepErr] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [codeErr, setCodeErr] = useState<string | null>(null);
  const suggestions = offers.filter((p) => !state.cart[p.id]).slice(0, 4);
  const maskCep = (v: string) => v.replace(/\D/g, "").slice(0, 8).replace(/(\d{5})(\d)/, "$1-$2");
  const calc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}-\d{3}$/.test(cep)) return setCepErr("Digite os 8 números do CEP.");
    if (cep === OUTSIDE_CEP) { set({ cep: null }); return setCepErr("Ainda não entregamos nesse CEP. Você pode retirar na loja, sem custo."); }
    setCepErr(null);
    set({ cep });
  };
  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() !== TEST_COUPON.code) return setCodeErr("Cupom não encontrado ou fora da validade.");
    setCodeErr(null);
    set({ coupon: TEST_COUPON.code });
    toast({ message: `Cupom ${TEST_COUPON.code} aplicado: 10% de desconto.`, duration: 2200 });
  };
  if (state.demo === "carregando")
    return (
      <Container className="py-8" >
        <Skeleton className="h-10 w-60" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]" aria-hidden>
          <div className="flex flex-col gap-3">{[0, 1, 2, 3].map((i) => <div key={i} className="flex gap-4 rounded-lg bg-surface-base p-4"><Skeleton className="size-20" /><div className="flex-1"><Skeleton className="h-4 w-1/2" /><Skeleton className="mt-2 h-3 w-1/4" /><Skeleton className="mt-4 h-5 w-1/5" /></div></div>)}</div>
          <Skeleton className="h-[320px] w-full rounded-lg" />
        </div>
        <p className="sr-only" role="status">Carregando o carrinho</p>
      </Container>
    );
  if (!c.lines.length)
    return (
      <Container className="py-12">
        <div className="mx-auto max-w-[560px] rounded-xl bg-surface-base py-6 shadow-1 ring-1 ring-inset ring-border-divider">
          <EmptyState pose="carrinho" title="Seu carrinho está vazio" action={<Button block onClick={() => router.push(`${S}#ofertas`)}>Ver ofertas da semana</Button>}>Os produtos que você adicionar aparecem aqui, com o frete e o desconto já calculados.</EmptyState>
        </div>
      </Container>
    );
  return (
    <Container>
      <Crumbs items={[["Início", ""], ["Carrinho"]]} />
      <h1 className="mt-3 font-display-italic text-[36px] font-black">Carrinho <span className="text-[20px] not-italic text-text-secondary">· {plural(c.count, "item", "itens")}</span></h1>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-6">
          <ul className="divide-y divide-border-divider rounded-lg bg-surface-base px-5 shadow-1 ring-1 ring-inset ring-border-divider">
            <AnimatePresence initial={false}>
              {c.lines.map(({ product: p, qty: n }) => (
                <motion.li key={p.id} layout exit={{ opacity: 0, height: 0 }} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 sm:flex-nowrap">
                  <Link href={`${S}/produtos/${p.id}`} className="w-20 shrink-0"><ProductImage icon={p.icon} name={p.name} iconSize={30} /></Link>
                  <div className="min-w-0 basis-[calc(100%-6rem)] sm:flex-1 sm:basis-auto">
                    <Link href={`${S}/produtos/${p.id}`} className="text-[16px] font-bold hover:underline">{p.name}</Link>
                    <p className="text-[14px] text-text-secondary">{p.unit} · {formatBRL(p.price)} cada</p>
                    <button type="button" onClick={() => { qty(p.id, 0); toast({ message: `${p.name} saiu do carrinho.`, duration: 1800 }); }} className="mt-1 inline-flex items-center gap-1 text-[14px] font-bold text-text-danger hover:underline"><Trash2 className="size-3.5" aria-hidden />Remover</button>
                  </div>
                  <QuantityStepper value={n} onChange={(v) => qty(p.id, v)} itemName={p.name} />
                  <p className="ml-auto w-24 text-right text-[18px] font-extrabold tabular-nums">{formatBRL(p.price * n)}</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="grid gap-4 md:grid-cols-2">
            <form onSubmit={calc} className="rounded-lg bg-surface-base p-5 shadow-1 ring-1 ring-inset ring-border-divider" noValidate>
              <label htmlFor="cep" className="flex items-center gap-2 text-[16px] font-extrabold"><Truck className="size-5 text-brand-wine" aria-hidden />Calcular frete</label>
              <div className="mt-3 flex gap-2">
                <input id="cep" inputMode="numeric" value={cep} onChange={(e) => setCep(maskCep(e.target.value))} placeholder="00000-000" aria-invalid={!!cepErr} aria-describedby="cep-msg" className="h-11 w-full rounded-sm bg-surface-base px-3 text-[16px] ring-1 ring-inset ring-border-field focus:outline-none focus:ring-2 focus:ring-brand-wine aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-status-danger" />
                <Button type="submit" variant="secondary">Calcular</Button>
              </div>
              <div id="cep-msg" aria-live="polite">
                {cepErr && <p className="mt-2 text-[14px] font-bold text-text-danger">{cepErr}</p>}
                {state.cep && !cepErr && (
                  <ul className="mt-3 flex flex-col gap-1.5 text-[15px]">
                    <li className="flex justify-between"><span>Entrega rápida · até 1 hora</span><strong>{c.fee === 0 ? "Grátis" : formatBRL(deliveryFee.rapida)}</strong></li>
                    <li className="flex justify-between"><span>Entrega agendada</span><strong>{c.fee === 0 ? "Grátis" : formatBRL(deliveryFee.agendada)}</strong></li>
                    <li className="flex justify-between"><span>Retirar na loja</span><strong>Grátis</strong></li>
                  </ul>
                )}
                {!state.cep && !cepErr && <p className="mt-2 text-[13px] text-text-secondary">Para testar fora da área, use 09999-000.</p>}
              </div>
            </form>
            <form onSubmit={apply} className="rounded-lg bg-surface-base p-5 shadow-1 ring-1 ring-inset ring-border-divider" noValidate>
              <label htmlFor="cupom" className="flex items-center gap-2 text-[16px] font-extrabold"><Tag className="size-5 text-brand-wine" aria-hidden />Cupom de desconto</label>
              {state.coupon ? (
                <p className="mt-3 flex items-center justify-between rounded-sm bg-status-success-tint px-3 py-2.5 text-[15px]">
                  <span><strong>{state.coupon}</strong> aplicado · 10% off</span>
                  <button type="button" onClick={() => set({ coupon: null })} className="font-bold underline underline-offset-4">Tirar</button>
                </p>
              ) : (
                <>
                  <div className="mt-3 flex gap-2">
                    <input id="cupom" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Ex.: VELOZ10" aria-invalid={!!codeErr} aria-describedby="cupom-msg" className="h-11 w-full rounded-sm bg-surface-base px-3 text-[16px] font-bold uppercase ring-1 ring-inset ring-border-field placeholder:font-normal placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-brand-wine aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-status-danger" />
                    <Button type="submit" variant="secondary">Aplicar</Button>
                  </div>
                  <p id="cupom-msg" aria-live="polite" className={cn("mt-2 text-[14px]", codeErr ? "font-bold text-text-danger" : "text-text-secondary")}>{codeErr ?? "Para testar, use VELOZ10."}</p>
                </>
              )}
            </form>
          </div>
        </div>
        <Summary onGo={() => router.push(`${S}/checkout`)} />
      </div>
      {suggestions.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display-italic text-[28px] font-black">Aproveite e leve também</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">{suggestions.map((p) => <SiteProductCard key={p.id} p={p} />)}</div>
        </section>
      )}
    </Container>
  );
}

export function Summary({ onGo, go = "Finalizar compra", mode = "rapida", loading, children }: { onGo?: () => void; go?: string; mode?: "rapida" | "agendada" | "retirada"; loading?: boolean; children?: React.ReactNode }) {
  const c = useCart(mode);
  const fee = mode === "retirada" ? 0 : c.fee;
  const total = c.subtotal - c.discount + fee;
  return (
    <aside aria-label="Resumo do pedido" className="sticky top-44 rounded-lg bg-surface-base p-5 shadow-1 ring-1 ring-inset ring-border-divider">
      <h2 className="text-[20px] font-extrabold">Resumo do pedido</h2>
      <dl className="mt-4 flex flex-col gap-2 text-[16px]">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatBRL(c.subtotal)}</dd></div>
        {c.discount > 0 && <div className="flex justify-between text-text-success"><dt>Cupom</dt><dd className="font-bold tabular-nums">−{formatBRL(c.discount)}</dd></div>}
        <div className="flex justify-between"><dt>Entrega</dt><dd className="tabular-nums">{fee === 0 ? <strong className="text-text-success">Grátis</strong> : formatBRL(fee)}</dd></div>
        <div className="mt-2 flex items-end justify-between border-t border-border-divider pt-3"><dt className="text-[18px] font-extrabold">Total</dt><dd className="font-display-italic text-[30px] font-black leading-8 tabular-nums">{formatBRL(total)}</dd></div>
      </dl>
      {c.savings > 0 && <p className="mt-2 rounded-sm bg-status-success-tint px-3 py-2 text-[14px] font-bold text-text-success">Você economiza {formatBRL(c.savings + c.discount)} nesta compra.</p>}
      {children}
      {onGo && <Button size="lg" block className="mt-5" onClick={onGo} loading={loading} loadingLabel="Enviando pedido..." trailing={<ArrowRight className="size-5" aria-hidden />}>{go}</Button>}
    </aside>
  );
}


