import { createFileRoute, Link } from "@tanstack/react-router";
import { useLibrary } from "@/context/LibraryContext";
import { BookCover } from "@/components/BookCover";
import { StatusBadge } from "@/components/StatusBadge";
import { FavoriteButton } from "@/components/FavoriteButton";

export const Route = createFileRoute("/libro/$id")({
  head: () => ({ meta: [{ title: "Detalle del libro · Atenea – Biblioteca Digital" }] }),
  component: Detalle,
});

function Detalle() {
  const { id } = Route.useParams();
  const { books, loans, ready } = useLibrary();
  const book = books.find((b) => b.id === id);
  const back = <Link to="/catalogo" className="text-sm font-medium text-muted-foreground hover:text-accent">← Volver al catálogo</Link>;
  if (!book) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        {back}
        <p className="mt-10 text-center text-muted-foreground">{ready ? "No encontramos este libro." : "Cargando…"}</p>
      </div>
    );
  }
  const loan = loans.find((l) => l.bookId === book.id);
  const fields = [["Autor", book.autor], ["Año", book.anio], ["Editorial", book.editorial], ["ISBN", book.isbn], ["Categoría", book.categoria], ["Páginas", book.paginas || "—"]];
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {back}
      <div className="mt-6 grid gap-10 md:grid-cols-[280px_1fr]">
        <BookCover book={book} className="mx-auto w-full max-w-[280px]" />
        <div>
          <StatusBadge disponible={book.disponible} />
          <h1 className="mt-3 text-4xl font-semibold">{book.titulo}</h1>
          <p className="mt-1 text-lg text-muted-foreground">{book.autor}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border bg-card p-5 sm:grid-cols-3">
            {fields.map(([k, v]) => (
              <div key={k}><dt className="text-xs uppercase tracking-wide text-muted-foreground">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
            ))}
          </dl>
          <h2 className="mt-8 text-xl font-semibold">Sinopsis</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{book.sinopsis}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {book.disponible ? (
              <Link to="/prestamos" search={{ libro: book.id }} className="rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90">Solicitar Préstamo</Link>
            ) : (
              <div className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
                Prestado a <strong>{loan?.nombre ?? "otro usuario"}</strong>{loan && <> · devolución estimada: <strong>{loan.fechaDevolucion}</strong></>}
              </div>
            )}
            <FavoriteButton id={book.id} className="h-12 w-12" />
          </div>
        </div>
      </div>
    </div>
  );
}
