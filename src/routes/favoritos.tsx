import { createFileRoute, Link } from "@tanstack/react-router";
import { useLibrary } from "@/context/LibraryContext";
import { BookCard } from "@/components/BookCard";

export const Route = createFileRoute("/favoritos")({
  head: () => ({ meta: [{ title: "Favoritos · Atenea – Biblioteca Digital" }] }),
  component: Favoritos,
});

function Favoritos() {
  const { books, favorites } = useLibrary();
  const list = books.filter((b) => favorites.includes(b.id));
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Mis Favoritos</h1>
      {list.length === 0 ? (
        <div className="mt-10 rounded-xl border bg-card p-12 text-center">
          <p className="text-lg">Aún no tienes libros favoritos.</p>
          <p className="mt-1 text-muted-foreground">Marca con el corazón los libros que te interesen.</p>
          <Link to="/catalogo" className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground">Ir al catálogo</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((b) => <BookCard key={b.id} book={b} />)}</div>
      )}
    </div>
  );
}
