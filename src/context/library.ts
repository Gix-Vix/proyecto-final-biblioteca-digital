import type { Book } from "@/data/books";

export interface Loan {
  folio: string;
  bookId: string;
  titulo: string;
  nombre: string;
  correo: string;
  fechaPrestamo: string;
  fechaDevolucion: string;
  observaciones: string;
  fechaDevuelto?: string;
}

export interface LibraryState {
  books: Book[];
  loans: Loan[];
  history: Loan[];
  favorites: string[];
  nextFolio: number;
}

export type LoanInput = Pick<Loan, "bookId" | "nombre" | "correo" | "fechaDevolucion" | "observaciones">;

export function todayISO(d = new Date()): string {
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function validateLoan(input: LoanInput, state: LibraryState, today = todayISO()): Record<string, string> {
  const e: Record<string, string> = {};
  const book = state.books.find((b) => b.id === input.bookId);
  if (!book) e["bookId"] = "Selecciona un libro.";
  else if (!book.disponible) e["bookId"] = "Este libro ya está prestado.";
  if (input.nombre.trim().length < 3) e["nombre"] = "Escribe el nombre completo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.correo.trim())) e["correo"] = "Correo no válido.";
  if (!input.fechaDevolucion) e["fechaDevolucion"] = "Elige una fecha.";
  else if (input.fechaDevolucion < today) e["fechaDevolucion"] = "La fecha no puede ser anterior a hoy.";
  return e;
}

export function createLoan(state: LibraryState, input: LoanInput, today = todayISO()): { state: LibraryState; loan: Loan } {
  const book = state.books.find((b) => b.id === input.bookId);
  if (!book || !book.disponible) throw new Error("Libro no disponible");
  const loan: Loan = { ...input, folio: `PRES-${state.nextFolio}`, titulo: book.titulo, fechaPrestamo: today };
  return {
    loan,
    state: {
      ...state,
      books: state.books.map((b) => (b.id === book.id ? { ...b, disponible: false } : b)),
      loans: [loan, ...state.loans],
      nextFolio: state.nextFolio + 1,
    },
  };
}

export function returnLoan(state: LibraryState, folio: string, today = todayISO()): LibraryState {
  const loan = state.loans.find((l) => l.folio === folio);
  if (!loan) return state;
  return {
    ...state,
    books: state.books.map((b) => (b.id === loan.bookId ? { ...b, disponible: true } : b)),
    loans: state.loans.filter((l) => l.folio !== folio),
    history: [{ ...loan, fechaDevuelto: today }, ...state.history],
  };
}
