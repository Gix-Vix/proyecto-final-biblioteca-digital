import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { useLibrary } from "@/context/LibraryContext";
import { todayISO, validateLoan } from "@/context/library";
import { CATEGORIAS, type Categoria } from "@/data/books";
import { cn } from "@/lib/utils";

interface PSearch { libro?: string; tab?: string }

export const Route = createFileRoute("/prestamos")({
  validateSearch: (s: Record<string, unknown>): PSearch => {
    const o: PSearch = {};
    if (typeof s["libro"] === "string") o.libro = s["libro"];
    if (typeof s["tab"] === "string") o.tab = s["tab"];
    return o;
  },
  head: () => ({ meta: [{ title: "Préstamos · Atenea – Biblioteca Digital" }] }),
  component: Prestamos,
});

const inputCls = "h-11 w-full rounded-lg border bg-card px-3 outline-hidden focus:border-accent";

function Field({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}

function Prestamos() {
  const { tab = "prestamos" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const tabs = [["prestamos", "Préstamos Simulados"], ["nuevo", "Agregar Nuevo Libro"]] as const;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Préstamos y Registro</h1>
      <div role="tablist" className="mt-6 inline-flex rounded-lg border bg-card p-1">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => void navigate({ to: ".", search: (p) => ({ ...p, tab: k }) })} className={cn("rounded-md px-4 py-2 text-sm font-medium", tab === k ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>
            {l}
          </button>
        ))}
      </div>
      {tab === "nuevo" ? <NewBook /> : <Loans />}
    </div>
  );
}

function Loans() {
  const lib = useLibrary();
  const { libro } = Route.useSearch();
  const today = todayISO();
  const empty = { bookId: "", nombre: "", correo: "", fechaDevolucion: "", observaciones: "" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => {
    if (libro && lib.ready) setForm((f) => ({ ...f, bookId: libro }));
  }, [libro, lib.ready]);
  const disponibles = lib.books.filter((b) => b.disponible);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateLoan(form, lib);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const loan = lib.addLoan(form);
    toast.success(`Préstamo registrado: ${loan.folio}`, { description: `«${loan.titulo}» para ${loan.nombre}` });
    setForm(empty);
  };
  const up = (k: keyof typeof empty) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="mt-8 space-y-10">
      <form onSubmit={submit} noValidate className="grid gap-4 rounded-xl border bg-card p-6 sm:grid-cols-2">
        <h2 className="text-xl font-semibold sm:col-span-2">Solicitar préstamo</h2>
        <Field label="Libro a solicitar" error={errors["bookId"]}>
          <select value={form.bookId} onChange={up("bookId")} className={inputCls}>
            <option value="">Selecciona un libro disponible…</option>
            {disponibles.map((b) => <option key={b.id} value={b.id}>{b.titulo} — {b.autor}</option>)}
          </select>
        </Field>
        <Field label="Nombre del solicitante" error={errors["nombre"]}><input value={form.nombre} onChange={up("nombre")} className={inputCls} /></Field>
        <Field label="Correo electrónico" error={errors["correo"]}><input type="email" value={form.correo} onChange={up("correo")} className={inputCls} /></Field>
        <Field label="Fecha de devolución estimada" error={errors["fechaDevolucion"]}><input type="date" min={today} value={form.fechaDevolucion} onChange={up("fechaDevolucion")} className={inputCls} /></Field>
        <div className="sm:col-span-2"><Field label="Observaciones (opcional)"><textarea value={form.observaciones} onChange={up("observaciones")} rows={3} className={cn(inputCls, "h-auto py-2")} /></Field></div>
        <div className="sm:col-span-2"><button className="rounded-lg bg-accent px-5 py-3 font-medium text-accent-foreground hover:bg-accent/90">Registrar préstamo</button></div>
      </form>

      <section>
        <h2 className="text-2xl font-semibold">Préstamos Activos ({lib.loans.length})</h2>
        {lib.loans.length === 0 ? <p className="mt-3 text-muted-foreground">No hay préstamos activos.</p> : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {lib.loans.map((l) => (
              <article key={l.folio} className="rounded-xl border bg-card p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-accent">{l.folio}</span>
                  <span className="text-xs text-muted-foreground">Devolver antes de {l.fechaDevolucion}</span>
                </div>
                <Link to="/libro/$id" params={{ id: l.bookId }} className="mt-2 block font-serif text-lg font-semibold hover:text-accent">{l.titulo}</Link>
                <p className="text-sm text-muted-foreground">{l.nombre} · {l.correo}</p>
                {l.observaciones && <p className="mt-2 text-sm italic">{l.observaciones}</p>}
                <button onClick={() => { lib.markReturned(l.folio); toast.success(`${l.folio} marcado como devuelto`); }} className="mt-4 rounded-lg border px-4 py-2 text-sm font-medium hover:border-success hover:text-success">Marcar como devuelto</button>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Historial de Devoluciones</h2>
        {lib.history.length === 0 ? <p className="mt-3 text-muted-foreground">Aún no hay devoluciones.</p> : (
          <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-secondary"><tr>{["Folio", "Libro", "Solicitante", "Prestado", "Devuelto"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
              <tbody>{lib.history.map((h) => (
                <tr key={h.folio} className="border-b last:border-0"><td className="px-4 py-3 font-mono">{h.folio}</td><td className="px-4 py-3">{h.titulo}</td><td className="px-4 py-3">{h.nombre}</td><td className="px-4 py-3">{h.fechaPrestamo}</td><td className="px-4 py-3">{h.fechaDevuelto}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function NewBook() {
  const { addBook } = useLibrary();
  const empty = { titulo: "", autor: "", categoria: "Tecnología" as Categoria, anio: "", isbn: "", sinopsis: "" };
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!f.titulo.trim()) errs["titulo"] = "Requerido.";
    if (!f.autor.trim()) errs["autor"] = "Requerido.";
    const anio = Number(f.anio);
    if (!Number.isInteger(anio) || anio < 1000 || anio > new Date().getFullYear()) errs["anio"] = "Año no válido.";
    if (!/^[\d-]{10,17}X?$/i.test(f.isbn.trim())) errs["isbn"] = "ISBN no válido.";
    if (f.sinopsis.trim().length < 10) errs["sinopsis"] = "Escribe una sinopsis breve.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const b = addBook({ titulo: f.titulo.trim(), autor: f.autor.trim(), categoria: f.categoria, anio, isbn: f.isbn.trim(), sinopsis: f.sinopsis.trim() });
    toast.success(`«${b.titulo}» agregado al catálogo`);
    setF(empty);
  };
  const up = (k: keyof typeof empty) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={submit} noValidate className="mt-8 grid gap-4 rounded-xl border bg-card p-6 sm:grid-cols-2">
      <h2 className="text-xl font-semibold sm:col-span-2">Dar de alta un libro</h2>
      <Field label="Título" error={errors["titulo"]}><input value={f.titulo} onChange={up("titulo")} className={inputCls} /></Field>
      <Field label="Autor" error={errors["autor"]}><input value={f.autor} onChange={up("autor")} className={inputCls} /></Field>
      <Field label="Categoría"><select value={f.categoria} onChange={up("categoria")} className={inputCls}>{CATEGORIAS.map((c) => <option key={c}>{c}</option>)}</select></Field>
      <Field label="Año" error={errors["anio"]}><input inputMode="numeric" value={f.anio} onChange={up("anio")} className={inputCls} /></Field>
      <Field label="ISBN" error={errors["isbn"]}><input value={f.isbn} onChange={up("isbn")} className={inputCls} /></Field>
      <div className="sm:col-span-2"><Field label="Sinopsis" error={errors["sinopsis"]}><textarea rows={4} value={f.sinopsis} onChange={up("sinopsis")} className={cn(inputCls, "h-auto py-2")} /></Field></div>
      <div className="sm:col-span-2"><button className="rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90">Agregar al catálogo</button></div>
    </form>
  );
}
