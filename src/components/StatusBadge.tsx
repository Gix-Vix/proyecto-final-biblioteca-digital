export function StatusBadge({ disponible }: { disponible: boolean }) {
  return disponible ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success">● Disponible</span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-danger-soft px-2.5 py-0.5 text-xs font-medium text-danger">● Prestado</span>
  );
}
