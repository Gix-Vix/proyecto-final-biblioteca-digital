export function Footer() {
  const rows = [
    ["Proyecto", "Atenea – Biblioteca Digital (Modalidad Individual)"],
    ["Integrante", "Plascencia Gutierrez Irving Yosef"],
    ["Materia", "Desarrollo de Aplicaciones Web en la Nube y Móviles"],
    ["Profesor", "Zeus Emanuel Gutiérrez Cobián"],
    ["Calendario", "2026B | CUCEI - Universidad de Guadalajara"],
  ];
  return (
    <footer className="mt-16 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:flex-row sm:items-center">
        <div className="shrink-0 rounded-xl bg-card p-3">
          <img src="/escudo-cucei.png" alt="Escudo CUCEI" className="h-24 w-24 object-contain" />
        </div>
        <dl className="grid gap-2 text-sm">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="inline font-semibold text-accent">{k}: </dt>
              <dd className="inline">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </footer>
  );
}
