import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Search, X } from "lucide-react";
import { useLibrary } from "@/context/LibraryContext";
import { BookCard } from "@/components/BookCard";
import { CATEGORIAS } from "@/data/books";
import { ORDENES, ORDEN_POR_DEFECTO, esOrden, ordenarLibros } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface CatSearch { q?: string; categoria?: string; estado?: string; orden?: string }

export const Route = createFileRoute("/catalogo")({
  validateSearch: (s: Record<string, unknown>): CatSearch => {
    const out: CatSearch = {};
    if (typeof s["q"] === "string" && s["q"]) out.q = s["q"];
    if (typeof s["categoria"] === "string") out.categoria = s["categoria"];
    if (typeof s["estado"] === "string") out.estado = s["estado"];
    if (typeof s["orden"] === "string" && esOrden(s["orden"])) out.orden = s["orden"];
    return out;
  },
  head: () => ({ meta: [{ title: "Catálogo · Atenea – Biblioteca Digital" }, { name: "description", content: "Busca, filtra y ordena los libros del catálogo de Atenea." }] }),
  component: Catalogo,
});

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={cn("rounded-full border px-3 py-1.5 text-sm transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-accent")}>
      {children}
    </button>
  );
}

function Catalogo() {
  const { books } = useLibrary();
  const { q = "", categoria = "Todas", estado = "Todos", orden = ORDEN_POR_DEFECTO } = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<CatSearch>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });
  const ordenSeguro = esOrden(orden) ? orden : ORDEN_POR_DEFECTO;
  const hayFiltros = q !== "" || categoria !== "Todas" || estado !== "Todos";
  const limpiar = () => void navigate({ to: ".", search: () => ({}), replace: true });
  const term = q.toLowerCase();
  const filtrados = books.filter(
    (b) =>
      (!term || b.titulo.toLowerCase().includes(term) || b.autor.toLowerCase().includes(term) || b.isbn.replace(/-/g, "").includes(term.replace(/-/g, ""))) &&
      (categoria === "Todas" || b.categoria === categoria) &&
      (estado === "Todos" || (estado === "Disponibles" ? b.disponible : !b.disponible)),
  );
  const list = ordenarLibros(filtrados, ordenSeguro);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Catálogo</h1>
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => set({ q: e.target.value })} placeholder="Buscar por título, autor o ISBN…" aria-label="Buscar en el catálogo" className="h-12 w-full rounded-lg border bg-card pl-10 pr-3 outline-hidden focus:border-accent" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Todas", ...CATEGORIAS].map((c) => <Chip key={c} active={categoria === c} onClick={() => set({ categoria: c })}>{c}</Chip>)}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {["Todos", "Disponibles", "Prestados"].map((e) => <Chip key={e} active={estado === e} onClick={() => set({ estado: e })}>{e}</Chip>)}
        {hayFiltros && (
          <button onClick={limpiar} className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-dashed px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground">
            <X className="h-3.5 w-3.5" /> Limpiar filtros
          </button>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Mostrando <span className="font-semibold text-foreground">{list.length}</span> de <span className="font-semibold text-foreground">{books.length}</span> libros
        </p>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Ordenar por</span>
          <span className="relative inline-flex">
            <select value={ordenSeguro} onChange={(e) => set({ orden: e.target.value })} aria-label="Ordenar los libros por" className="h-10 appearance-none rounded-lg border bg-card pl-3 pr-9 text-sm outline-hidden focus:border-accent">
              {ORDENES.map((o) => <option key={o.valor} value={o.valor}>{o.etiqueta}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </span>
        </label>
      </div>
      {list.length === 0 ? (
        <p className="mt-10 rounded-xl border bg-card p-10 text-center text-muted-foreground">No se encontraron libros con esos criterios.</p>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((b) => <BookCard key={b.id} book={b} />)}</div>
      )}
    </div>
  );
}
