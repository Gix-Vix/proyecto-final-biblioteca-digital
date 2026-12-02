# Atenea – Biblioteca Digital

Aplicación 100% en español, sin servidor ni base de datos: todo (catálogo, préstamos, historial y favoritos) se guarda en el navegador del usuario.

## Identidad visual
- Fondo marfil `#F8F7F4`, tarjetas blancas con borde sutil, primario azul marino `#1E293B`, acento ámbar `#D97706`, insignias verde (Disponible) y rojo suave (Prestado).
- Tipografía editorial: serif para títulos (Fraunces) y sans para texto (Inter).
- Portadas generadas con diseño editorial (bloques de color por categoría con título y autor tipografiados), sin imágenes externas que puedan romperse.
- Responsivo, con menú hamburguesa en móvil.

## Pantallas
1. **Barra de navegación fija**: logo "Atenea Digital"; enlaces Inicio, Catálogo, Préstamos (contador de activos) y Favoritos (contador).
2. **Inicio `/`**: bienvenida con búsqueda rápida que lleva a `/catalogo?q=...`; 4 tarjetas de resumen en tiempo real; "Libros Destacados" (4).
3. **Catálogo `/catalogo`**: búsqueda por título, autor o ISBN; filtros por categoría y estado; cuadrícula con portada, datos, insignia, corazón y "Ver detalle".
4. **Detalle `/libro/:id`**: "← Volver al catálogo", ficha completa, favorito, y "Solicitar Préstamo" (lleva a `/prestamos?libro=id`) o, si está prestado, quién lo tiene y la fecha de devolución.
5. **Préstamos `/prestamos`** con dos pestañas:
   - Préstamos simulados: formulario validado (solo libros disponibles, nombre, correo, fecha ≥ hoy, observaciones), folio `PRES-1042` incremental, aviso de confirmación, lista de activos con "Marcar como devuelto" e Historial de Devoluciones.
   - Agregar nuevo libro: Título, Autor, Categoría, Año, ISBN, Sinopsis; aparece de inmediato en el catálogo.
6. **Favoritos `/favoritos`**: lista con detalle y quitar; estado vacío con botón al catálogo.
7. **Pie de página** oscuro `#0F172A` con el escudo `/escudo-cucei.png` (fondo blanco, padding, bordes redondeados) y los textos exactos del proyecto, integrante, materia, profesor y calendario.

## Datos iniciales
12 libros reales: p. ej. Clean Code, The Pragmatic Programmer, Refactoring, Design Patterns (Desarrollo de Software); The Phoenix Project, Código Limpio-tecnología... (Tecnología); The Art of Deception, Hacking: The Art of Exploitation (Ciberseguridad); Cien años de soledad, Pedro Páramo (Literatura); Breve historia del tiempo, Cosmos (Ciencia). Con año, editorial, ISBN, páginas y sinopsis.

## Detalles técnicos
- El proyecto ya está sobre React + Vite + TypeScript con TanStack Router (enrutado por archivos), que cumple la misma función que React Router DOM; se mantiene para no romper la plantilla. Si el profesor exige React Router DOM literalmente, se puede cambiar.
- Carpetas: `src/components/`, `src/data/books.ts`, `src/context/LibraryContext.tsx` (estado + persistencia en localStorage, leída solo en el navegador para evitar errores de renderizado en servidor), y las pantallas en `src/routes/` (equivalente a `src/pages/`).
- Filtros y búsqueda del catálogo en la URL (`?q=&categoria=&estado=`).
- `vercel.json` en la raíz con el rewrite solicitado.
- Pruebas pequeñas de la lógica: préstamo cambia estado a Prestado, devolución lo regresa y pasa al historial, folio incremental, fecha mínima hoy.

## Pendiente del usuario
- La imagen `escudo-cucei.png` no existe en el proyecto: hay que subirla. Mientras tanto se muestra un espacio reservado con el texto "CUCEI".
