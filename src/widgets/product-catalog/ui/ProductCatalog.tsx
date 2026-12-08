"use client";

import { useState } from "react";
import { PAGE_SIZE, ProductCard } from "@/entities/product";
import { CategorySelect } from "@/features/category-filter";
import { FavoritesCounter } from "@/features/favorite-product";
import { SearchInput } from "@/features/product-search";
import { useDebouncedValue } from "@/shared/lib/use-debounced-value";
import { Alert, AlertDescription } from "@/shared/ui/alert";
import { Button } from "@/shared/ui/button";
import { Skeleton } from "@/shared/ui/skeleton";
import { useProducts } from "../model/useProducts";

export function ProductCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(0);

  const q = useDebouncedValue(query, 400);
  const { data, error, loading } = useProducts({ q, category, page });

  const total = data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <SearchInput value={query} onChange={setQuery} className="w-full sm:w-80" />
        <CategorySelect value={category} onChange={setCategory} />
        <div className="ml-auto">
          <FavoritesCounter />
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>Не удалось загрузить товары: {error.message}</AlertDescription>
        </Alert>
      )}

      {loading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : data && data.products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">Товаров не найдено</p>
      )}

      <div className="flex items-center justify-center gap-2">
        <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>
          Назад
        </Button>
        <span className="text-sm text-muted-foreground">
          {page + 1} / {pageCount}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page + 1 >= pageCount}
          onClick={() => setPage(page + 1)}
        >
          Вперёд
        </Button>
      </div>
    </section>
  );
}
