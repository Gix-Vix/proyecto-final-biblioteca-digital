# Atenea – Biblioteca Digital

## 1. Descripción general de la aplicación
**Atenea – Biblioteca Digital** es una aplicación web modular de una sola página (SPA) desarrollada con React y Vite que permite explorar un catálogo digital de libros, realizar búsquedas y filtros en tiempo real, consultar la ficha bibliográfica detallada de cada ejemplar, gestionar préstamos y devoluciones simuladas con folio, registrar nuevos títulos y administrar una lista personal de favoritos con persistencia local mediante `localStorage`.

## 2. Problema o necesidad que resuelve
Muchas colecciones académicas o bibliotecas pequeñas no cuentan con una interfaz web ágil y responsiva que permita consultar desde computadora o celular qué ejemplares están disponibles, filtrarlos por categoría o llevar un control ordenado de préstamos y devoluciones. Esta aplicación resuelve dicha necesidad mediante un sistema ligero, intuitivo y 100% funcional del lado del cliente.

## 3. Integrante y rol
* **Plascencia Gutierrez Irving Yosef** *(Modalidad Individual)* — Planeación de arquitectura de pantallas, diseño e iteración de prompts con IA, integración del escudo y datos institucionales de CUCEI, ampliación del catálogo de datos, configuración de enrutamiento SPA para Vercel, control de versiones en GitHub, elaboración del diagrama de pantallas, grabación de evidencias y documentación técnica.

## 4. Tecnologías utilizadas
* **React** (Componentes funcionales, Props y Hooks `useState` / `useEffect`)
* **TypeScript / JavaScript** (Tipado de datos y lógica de negocio)
* **Vite** (Entorno de desarrollo y compilación para producción)
* **React Router DOM** (Enrutamiento dinámico en el cliente)
* **HTML5 y Tailwind CSS** (Diseño editorial responsivo para laptop y móvil)
* **Web Storage API (`localStorage`)** (Persistencia local de catálogo, préstamos, historial de devoluciones y favoritos)
* **Git y GitHub** (Control de versiones)
* **Vercel** (Alojamiento y despliegue continuo)

## 5. Herramientas de Inteligencia Artificial utilizadas
* **Gemini:** Planeación de la arquitectura de 5 pantallas, redacción del prompt maestro, diseño de iteraciones de mejora y apoyo técnico en depuración y documentación.
* **Lovable:** Generación inicial de la aplicación web en React + Vite a partir del prompt maestro e iteraciones visuales y funcionales.

## 6. Prompts principales y uso de la IA
El desarrollo combinó generación asistida por IA con ajustes manuales en Visual Studio Code:
1. **Prompt maestro de arquitectura:** Se solicitó una aplicación 100% frontend en React + Vite con 5 rutas (`/`, `/catalogo`, `/libro/:id`, `/prestamos` y `/favoritos`), catálogo inicial de 12 libros variados, persistencia en `localStorage`, validaciones de formulario sin recarga de página (`preventDefault`), diseño responsivo y pie de página institucional de CUCEI.
2. **Iteración de experiencia de usuario:** Se instruyó a la IA para añadir mejoras interactivas en navegación, validación de fechas y filtrado del catálogo.
3. **Ajustes manuales en VS Code:** Se integró el logotipo oficial `public/escudo-cucei.png`, se añadió `vercel.json` para evitar errores 404 en rutas SPA, se amplió el catálogo inicial a 13 libros incorporando *Fundamentos de Seguridad en Redes* (William Stallings) y se verificó la compilación de producción con `npm run build`.

## 7. Funcionalidades principales
* **Inicio / Dashboard (`/`):** Muestra métricas dinámicas en tiempo real (total de libros, disponibles, préstamos activos y favoritos), barra de búsqueda rápida y selección de libros destacados.
* **Catálogo y Búsqueda (`/catalogo`):** Búsqueda instantánea por título, autor o ISBN, combinable con filtros por categoría y disponibilidad (*Disponibles / Prestados*).
* **Detalle del Libro (`/libro/:id`):** Ficha completa con título, autor, año, editorial, ISBN, categoría, páginas, sinopsis, estado actual, botón de favoritos y acceso directo para solicitar préstamo.
* **Préstamos y Registro (`/prestamos`):**
  * *Préstamos simulados:* Formulario validado que asigna un folio único, cambia automáticamente el estado del libro a "Prestado", lista los préstamos activos y permite marcar devoluciones enviándolas al historial.
  * *Registro de nuevos libros:* Formulario funcional para dar de alta títulos adicionales en el catálogo y conservarlos en `localStorage`.
* **Favoritos (`/favoritos`):** Sección personalizada con los libros marcados por el usuario para acceso rápido.

## 8. Estructura del proyecto
```text
proyecto-final-biblioteca-digital/
├── public/
│   └── escudo-cucei.png      # Escudo oficial de CUCEI para el pie de página
├── src/
│   ├── components/           # Navbar, Footer, tarjetas de libro y componentes UI
│   ├── pages/                # Inicio, Catálogo, Detalle, Préstamos y Favoritos
│   ├── data/                 # Catálogo inicial de 13 libros
│   ├── App.tsx               # Configuración de rutas y estructura principal
│   └── main.tsx              # Punto de entrada de React
├── vercel.json               # Reglas de redirección SPA para Vercel
├── package.json              # Dependencias y scripts de Vite
└── README.md                 # Documentación técnica del proyecto

## 9. Instrucciones para instalar y ejecutar en local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Gix-Vix/proyecto-final-biblioteca-digital.git


## 10. Capturas y enlaces de evidencia
* **Repositorio público en GitHub:** https://github.com/Gix-Vix/proyecto-final-biblioteca-digital.git
* **Aplicación desplegada en Vercel:** https://proyecto-final-biblioteca-digital.vercel.app/
