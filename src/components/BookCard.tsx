import { Link } from "@tanstack/react-router";
import type { Book } from "@/data/books";
import { BookCover } from "./BookCover";
import { StatusBadge } from "./StatusBadge";
import { FavoriteButton } from "./FavoriteButton";

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="flex flex-col rounded-xl border bg-card p-4 transition-shadow hover:shadow-lg">
      <Link to="/libro/$id" params={{ id: book.id }}>
        <BookCover book={book} />
      </Link>
      <div className="mt-4 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-accent">{book.categoria}</p>
          <h3 className="mt-1 truncate text-base font-semibold">{book.titulo}</h3>
          <p className="truncate text-sm text-muted-foreground">{book.autor}</p>
        </div>
        <FavoriteButton id={book.id} className="shrink-0" />
      </div>
      <div className="mt-auto flex items-center justify-between pt-4">
        <StatusBadge disponible={book.disponible} />
        <Link to="/libro/$id" params={{ id: book.id }} className="text-sm font-medium text-primary hover:text-accent">
          Ver detalle →
        </Link>
      </div>
    </article>
  );
}
