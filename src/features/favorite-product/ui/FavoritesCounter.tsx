"use client";

import { Badge } from "@/shared/ui/badge";
import { useFavoritesStore } from "../model/favoritesStore";

export function FavoritesCounter() {
  const count = useFavoritesStore((state) => state.ids.length);

  return <Badge variant="outline">Избранное: {count}</Badge>;
}
