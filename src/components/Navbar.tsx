import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
import { useLibrary } from "@/context/LibraryContext";

export function Navbar() {
  const { loans, favorites } = useLibrary();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: "Inicio" },
    { to: "/catalogo", label: "Catálogo" },
    { to: "/prestamos", label: "Préstamos", count: loans.length },
    { to: "/favoritos", label: "Favoritos", count: favorites.length },
  ] as const;
  const cls = "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary";
  const active = { className: "text-primary bg-secondary" };
  const items = links.map((l) => (
    <Link key={l.to} to={l.to} className={cls} activeProps={active} activeOptions={{ exact: l.to === "/" }} onClick={() => setOpen(false)}>
      {l.label}
      {"count" in l && (
        <span className="grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[11px] font-semibold text-accent-foreground">{l.count}</span>
      )}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-accent"><BookOpen className="h-5 w-5" /></span>
          <span className="font-serif text-lg font-semibold">Atenea <span className="text-accent">Digital</span></span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">{items}</nav>
        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Abrir menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="flex flex-col gap-1 border-t px-4 py-3 md:hidden">{items}</nav>}
    </header>
  );
}
