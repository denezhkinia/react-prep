"use client";

import { useEffect, useState } from "react";
import { fetchCategories, type Category } from "@/entities/category";

type CategorySelectProps = {
  /** slug выбранной категории, "" — все категории */
  value: string;
  onChange: (slug: string) => void;
};

export function CategorySelect({ value, onChange }: CategorySelectProps) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories(controller.signal)
      .then(setCategories)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <select
      aria-label="Категория"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs"
    >
      <option value="">Все категории</option>
      {categories.map((c) => (
        <option key={c.slug} value={c.name}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
