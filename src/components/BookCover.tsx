import type { Book, Categoria } from "@/data/books";
import { cn } from "@/lib/utils";

const PALETTE: Record<Categoria, string> = {
  "Tecnología": "linear-gradient(160deg, oklch(0.35 0.08 240), oklch(0.22 0.05 250))",
  "Ciberseguridad": "linear-gradient(160deg, oklch(0.3 0.06 160), oklch(0.18 0.04 170))",
  "Literatura": "linear-gradient(160deg, oklch(0.45 0.12 30), oklch(0.28 0.08 25))",
  "Ciencia": "linear-gradient(160deg, oklch(0.32 0.1 290), oklch(0.2 0.06 280))",
  "Desarrollo de Software": "linear-gradient(160deg, oklch(0.3 0.04 260), oklch(0.18 0.03 265))",
};

export function BookCover({ book, className }: { book: Book; className?: string }) {
  return (
    <div
      className={cn("relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-md p-4 text-primary-foreground shadow-md", className)}
      style={{ background: PALETTE[book.categoria] }}
    >
      <div className="absolute inset-y-0 left-2 w-px bg-primary-foreground/20" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">{book.categoria}</span>
      <div>
        <div className="mb-2 h-0.5 w-8 bg-accent" />
        <p className="font-serif text-lg leading-tight font-semibold">{book.titulo}</p>
        <p className="mt-2 text-xs opacity-80">{book.autor}</p>
      </div>
      <span className="text-[10px] opacity-60">{book.anio}</span>
    </div>
  );
}
