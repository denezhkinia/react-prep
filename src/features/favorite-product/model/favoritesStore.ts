import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  ids: number[];
  toggle: (id: number) => void;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const ids = get().ids;
        if (ids.includes(id)) {
          ids.splice(ids.indexOf(id), 1);
        } else {
          ids.push(id);
        }
        set({ ids });
      },
    }),
    { name: "favorites" },
  ),
);
