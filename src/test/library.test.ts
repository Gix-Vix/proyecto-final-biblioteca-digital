import { describe, it, expect } from "vitest";
import { createLoan, returnLoan, validateLoan, type LibraryState } from "@/context/library";
import { INITIAL_BOOKS } from "@/data/books";

const base: LibraryState = { books: INITIAL_BOOKS, loans: [], history: [], favorites: [], nextFolio: 1042 };
const input = { bookId: "1", nombre: "Ana López", correo: "ana@mail.com", fechaDevolucion: "2026-12-10", observaciones: "" };

describe("préstamos", () => {
  it("prestar marca el libro como Prestado y genera folio PRES-1042", () => {
    const { state, loan } = createLoan(base, input, "2026-12-02");
    expect(loan.folio).toBe("PRES-1042");
    expect(state.books.find((b) => b.id === "1")?.disponible).toBe(false);
    expect(createLoan(state, { ...input, bookId: "2" }, "2026-12-02").loan.folio).toBe("PRES-1043");
  });
  it("devolver regresa el libro a Disponible y lo pasa al historial", () => {
    const s = returnLoan(createLoan(base, input).state, "PRES-1042", "2026-12-05");
    expect(s.books.find((b) => b.id === "1")?.disponible).toBe(true);
    expect(s.loans).toHaveLength(0);
    expect(s.history[0]?.folio).toBe("PRES-1042");
  });
  it("rechaza fecha anterior a hoy y libros prestados", () => {
    expect(validateLoan({ ...input, fechaDevolucion: "2026-12-01" }, base, "2026-12-02")["fechaDevolucion"]).toBeDefined();
    expect(validateLoan(input, base, "2026-12-02")).toEqual({});
    const prestado = createLoan(base, input).state;
    expect(validateLoan(input, prestado, "2026-12-02")["bookId"]).toBeDefined();
  });
});
