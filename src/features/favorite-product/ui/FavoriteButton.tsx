"use client";

import { Button } from "@/shared/ui/button";
import { useFavoritesStore } from "../model/favoritesStore";

type FavoriteButtonProps = {
  productId: number;
};

export function FavoriteButton({ productId }: FavoriteButtonProps) {
  const { ids, toggle } = useFavoritesStore();
  const isFavorite = ids.includes(productId);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isFavorite ? "Убрать из избранного" : "В избранное"}
      aria-pressed={isFavorite}
      onClick={() => toggle(productId)}
    >
      {isFavorite ? "★" : "☆"}
    </Button>
  );
}
