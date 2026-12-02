import type { Book } from "@/data/books";

export type Orden = "titulo" | "anio" | "disponibles";

export const ORDEN_POR_DEFECTO: Orden = "titulo";

export const ORDENES: { valor: Orden; etiqueta: string }[] = [
  { valor: "titulo", etiqueta: "Título (A-Z)" },
  { valor: "anio", etiqueta: "Año (más reciente primero)" },
  { valor: "disponibles", etiqueta: "Disponibles primero" },
];

export function esOrden(valor: string): valor is Orden {
  return ORDENES.some((o) => o.valor === valor);
}

const porTitulo = (a: Book, b: Book) => a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" });

/** Devuelve una copia ordenada de la lista; nunca modifica el arreglo recibido. */
export function ordenarLibros(books: Book[], orden: Orden): Book[] {
  const copia = [...books];
  switch (orden) {
    case "anio":
      return copia.sort((a, b) => b.anio - a.anio || porTitulo(a, b));
    case "disponibles":
      return copia.sort((a, b) => Number(b.disponible) - Number(a.disponible) || porTitulo(a, b));
    case "titulo":
    default:
      return copia.sort(porTitulo);
  }
}
