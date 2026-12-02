import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BookCopy, BookCheck, Clock, Heart, Search } from "lucide-react";
import { useLibrary } from "@/context/LibraryContext";
import { BookCard } from "@/components/BookCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Inicio · Atenea – Biblioteca Digital" }, { name: "description", content: "Explora el catálogo, solicita préstamos y guarda tus libros favoritos." }] }),
  component: Index,
});

function Index() {
  const { books, loans, favorites } = useLibrary();
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const stats = [
    { label: "Total de Libros", value: books.length, icon: BookCopy },
    { label: "Libros Disponibles", value: books.filter((b) => b.disponible).length, icon: BookCheck },
    { label: "Préstamos Activos", value: loans.length, icon: Clock },
    { label: "Mis Favoritos", value: favorites.length, icon: Heart },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="py-14 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Biblioteca Digital</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Bienvenido a Atenea, tu acervo de conocimiento.</h1>
        <form
          className="mt-8 flex max-w-xl gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void navigate({ to: "/catalogo", search: { q: q.trim() } });
          }}
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca por título, autor o ISBN…" aria-label="Búsqueda rápida" className="h-12 w-full rounded-lg border bg-card pl-10 pr-3 outline-hidden focus:border-accent" />
          </div>
          <button className="h-12 rounded-lg bg-primary px-5 font-medium text-primary-foreground hover:bg-primary/90">Buscar</button>
        </form>
      </section>
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-card p-5">
            <s.icon className="h-5 w-5 text-accent" />
            <p className="mt-3 font-serif text-3xl font-semibold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </section>
      <section className="mt-14">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Libros Destacados</h2>
          <Link to="/catalogo" className="text-sm font-medium text-accent">Ver catálogo →</Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {books.slice(0, 4).map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </section>
    </div>
  );
}
