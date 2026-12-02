import { describe, it, expect } from "vitest";
import { esOrden, ORDEN_POR_DEFECTO, ordenarLibros, type Orden } from "@/lib/catalog";
import { INITIAL_BOOKS } from "@/data/books";

const titulos = (orden: Orden) => ordenarLibros(INITIAL_BOOKS, orden).map((b) => b.titulo);

describe("orden del catálogo", () => {
  it("Título (A-Z) ignora mayúsculas y acentos", () => {
    expect(titulos("titulo")).toEqual([
      "Breve historia del tiempo",
      "Cien años de soledad",
      "Clean Code",
      "Cosmos",
      "Design Patterns",
      "Hacking: The Art of Exploitation",
      "Pedro Páramo",
      "Refactoring",
      "Sapiens: De animales a dioses",
      "The Art of Deception",
      "The Phoenix Project",
      "The Pragmatic Programmer",
    ]);
  });

  it("Año (más reciente primero) empieza en 2013 y termina en 1955", () => {
    const l = ordenarLibros(INITIAL_BOOKS, "anio");
    expect(l[0]?.titulo).toBe("The Phoenix Project");
    expect(l[0]?.anio).toBe(2013);
    expect(l.at(-1)?.titulo).toBe("Pedro Páramo");
    expect(l.map((b) => b.anio)).toEqual([...l.map((b) => b.anio)].sort((a, b) => b - a));
  });

  it("Disponibles primero empuja el libro prestado al final", () => {
    const prestado = INITIAL_BOOKS.map((b) => (b.id === "1" ? { ...b, disponible: false } : b));
    const l = ordenarLibros(prestado, "disponibles");
    expect(l[0]?.titulo).toBe("Breve historia del tiempo");
    expect(l.at(-1)?.titulo).toBe("Clean Code");
    const primeroPrestado = l.findIndex((b) => !b.disponible);
    expect(primeroPrestado).toBe(11);
    expect(l.slice(0, primeroPrestado).every((b) => b.disponible)).toBe(true);
    expect(l.slice(primeroPrestado).every((b) => !b.disponible)).toBe(true);
  });

  it("no modifica la lista original", () => {
    const antes = INITIAL_BOOKS.map((b) => b.titulo);
    ordenarLibros(INITIAL_BOOKS, "anio");
    expect(INITIAL_BOOKS.map((b) => b.titulo)).toEqual(antes);
  });

  it("solo acepta los tres criterios de orden", () => {
    expect(esOrden("titulo")).toBe(true);
    expect(esOrden("anio")).toBe(true);
    expect(esOrden("disponibles")).toBe(true);
    expect(esOrden("precio")).toBe(false);
    expect(ORDEN_POR_DEFECTO).toBe("titulo");
  });
});
