import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { INITIAL_BOOKS, type Book } from "@/data/books";
import { createLoan, returnLoan, type LibraryState, type Loan, type LoanInput } from "./library";

const KEY = "atenea-biblioteca-v1";
const initial: LibraryState = { books: INITIAL_BOOKS, loans: [], history: [], favorites: [], nextFolio: 1042 };

interface Ctx extends LibraryState {
  ready: boolean;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  addLoan: (input: LoanInput) => Loan;
  markReturned: (folio: string) => void;
  addBook: (b: Omit<Book, "id" | "disponible" | "editorial" | "paginas"> & Partial<Pick<Book, "editorial" | "paginas">>) => Book;
}

const LibraryContext = createContext<Ctx | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LibraryState>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...(JSON.parse(raw) as Partial<LibraryState>) });
    } catch {
      /* datos corruptos: se usan los iniciales */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, ready]);

  const toggleFavorite = useCallback((id: string) => {
    setState((s) => ({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id] }));
  }, []);

  const addLoan = (input: LoanInput) => {
    const r = createLoan(state, input);
    setState(r.state);
    return r.loan;
  };

  const addBook: Ctx["addBook"] = (b) => {
    const book: Book = { editorial: "No especificada", paginas: 0, ...b, id: `u${Date.now()}`, disponible: true };
    setState((s) => ({ ...s, books: [...s.books, book] }));
    return book;
  };

  const value: Ctx = {
    ...state,
    ready,
    toggleFavorite,
    isFavorite: (id) => state.favorites.includes(id),
    addLoan,
    markReturned: (folio) => setState((s) => returnLoan(s, folio)),
    addBook,
  };
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const c = useContext(LibraryContext);
  if (!c) throw new Error("useLibrary fuera de LibraryProvider");
  return c;
}
