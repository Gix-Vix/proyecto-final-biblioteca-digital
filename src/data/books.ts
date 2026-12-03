export type Categoria = "Tecnología" | "Ciberseguridad" | "Literatura" | "Ciencia" | "Desarrollo de Software";
export const CATEGORIAS: Categoria[] = ["Tecnología", "Ciberseguridad", "Literatura", "Ciencia", "Desarrollo de Software"];

export interface Book {
  id: string;
  titulo: string;
  autor: string;
  anio: number;
  editorial: string;
  isbn: string;
  categoria: Categoria;
  paginas: number;
  sinopsis: string;
  disponible: boolean;
}

export const INITIAL_BOOKS: Book[] = [
  { id: "1", titulo: "Clean Code", autor: "Robert C. Martin", anio: 2008, editorial: "Prentice Hall", isbn: "978-0132350884", categoria: "Desarrollo de Software", paginas: 464, disponible: true, sinopsis: "Un manual de artesanía del software ágil. Martin enseña a distinguir el código bueno del malo, cómo escribir funciones pequeñas y expresivas, nombrar con intención y refactorizar continuamente para mantener sistemas legibles a largo plazo." },
  { id: "2", titulo: "The Pragmatic Programmer", autor: "Andrew Hunt y David Thomas", anio: 1999, editorial: "Addison-Wesley", isbn: "978-0201616224", categoria: "Desarrollo de Software", paginas: 352, disponible: true, sinopsis: "Una colección de consejos prácticos para convertirse en un mejor programador: desde la responsabilidad personal y el desarrollo de carrera hasta técnicas de arquitectura que mantienen el código flexible y fácil de adaptar." },
  { id: "3", titulo: "Refactoring", autor: "Martin Fowler", anio: 1999, editorial: "Addison-Wesley", isbn: "978-0201485677", categoria: "Desarrollo de Software", paginas: 431, disponible: true, sinopsis: "El catálogo clásico de técnicas para mejorar el diseño del código existente sin cambiar su comportamiento, con ejemplos paso a paso y la importancia de las pruebas automatizadas." },
  { id: "4", titulo: "Design Patterns", autor: "Gamma, Helm, Johnson y Vlissides", anio: 1994, editorial: "Addison-Wesley", isbn: "978-0201633610", categoria: "Desarrollo de Software", paginas: 395, disponible: true, sinopsis: "La obra de la «Banda de los Cuatro» que describe 23 patrones de diseño orientado a objetos, ofreciendo soluciones reutilizables a problemas recurrentes en el diseño de software." },
  { id: "5", titulo: "The Phoenix Project", autor: "Gene Kim, Kevin Behr y George Spafford", anio: 2013, editorial: "IT Revolution Press", isbn: "978-0988262591", categoria: "Tecnología", paginas: 345, disponible: true, sinopsis: "Una novela sobre TI y DevOps: Bill, gerente de operaciones, debe rescatar un proyecto crítico en 90 días, descubriendo en el camino los principios del flujo, la retroalimentación y el aprendizaje continuo." },
  { id: "6", titulo: "Sapiens: De animales a dioses", autor: "Yuval Noah Harari", anio: 2011, editorial: "Debate", isbn: "978-8499926223", categoria: "Ciencia", paginas: 496, disponible: true, sinopsis: "Un recorrido por la historia de la humanidad, desde la revolución cognitiva hasta la científica, explorando cómo la biología y la cultura moldearon nuestras sociedades." },
  { id: "7", titulo: "The Art of Deception", autor: "Kevin D. Mitnick", anio: 2002, editorial: "Wiley", isbn: "978-0471237129", categoria: "Ciberseguridad", paginas: 352, disponible: true, sinopsis: "El famoso hacker explica cómo la ingeniería social explota la confianza humana para vulnerar sistemas, con casos reales y recomendaciones para proteger a las organizaciones." },
  { id: "8", titulo: "Hacking: The Art of Exploitation", autor: "Jon Erickson", anio: 2008, editorial: "No Starch Press", isbn: "978-1593271442", categoria: "Ciberseguridad", paginas: 488, disponible: true, sinopsis: "Una introducción técnica a la explotación de software: programación en C, desbordamientos de búfer, redes y criptografía, explicados desde la perspectiva del atacante." },
  { id: "9", titulo: "Cien años de soledad", autor: "Gabriel García Márquez", anio: 1967, editorial: "Sudamericana", isbn: "978-0307474728", categoria: "Literatura", paginas: 471, disponible: true, sinopsis: "La saga de la familia Buendía a lo largo de siete generaciones en el mítico pueblo de Macondo, obra cumbre del realismo mágico." },
  { id: "10", titulo: "Pedro Páramo", autor: "Juan Rulfo", anio: 1955, editorial: "Fondo de Cultura Económica", isbn: "978-9681604079", categoria: "Literatura", paginas: 124, disponible: true, sinopsis: "Juan Preciado viaja a Comala en busca de su padre, Pedro Páramo, y encuentra un pueblo habitado por murmullos y almas en pena." },
  { id: "11", titulo: "Breve historia del tiempo", autor: "Stephen Hawking", anio: 1988, editorial: "Crítica", isbn: "978-8484328926", categoria: "Ciencia", paginas: 256, disponible: true, sinopsis: "Hawking explica de forma accesible el origen del universo, los agujeros negros, el Big Bang y la naturaleza del tiempo." },
  { id: "12", titulo: "Cosmos", autor: "Carl Sagan", anio: 1980, editorial: "Random House", isbn: "978-0345539434", categoria: "Ciencia", paginas: 396, disponible: true, sinopsis: "Un viaje por la evolución del universo y de la ciencia, que conecta astronomía, historia y filosofía con la curiosidad humana." },
  { id: "13", titulo: "Fundamentos de Seguridad en Redes", autor: "William Stallings", anio: 2017, editorial: "Pearson", isbn: "978-0134527338", categoria: "Ciberseguridad", paginas: 464, disponible: true, sinopsis: "Guía práctica sobre criptografía, autenticación, seguridad en aplicaciones web, firewalls y detección de intrusos en redes modernas."},
];
