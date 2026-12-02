import { Heart } from "lucide-react";
import { useLibrary } from "@/context/LibraryContext";
import { cn } from "@/lib/utils";

export function FavoriteButton({ id, className }: { id: string; className?: string }) {
  const { isFavorite, toggleFavorite } = useLibrary();
  const fav = isFavorite(id);
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(id)}
      aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
      aria-pressed={fav}
      className={cn("grid h-9 w-9 place-items-center rounded-full border bg-card transition-colors hover:border-accent", className)}
    >
      <Heart className={cn("h-4 w-4", fav ? "fill-accent text-accent" : "text-muted-foreground")} />
    </button>
  );
}
