"use client";

import { useEffect, useState } from "react";
import { fetchProducts, PAGE_SIZE, type ProductList } from "@/entities/product";

type UseProductsParams = {
  q: string;
  category: string;
  page: number;
};

export function useProducts({ q, category, page }: UseProductsParams) {
  const [data, setData] = useState<ProductList | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProducts({ q, category, skip: page * PAGE_SIZE })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [q, category, page]);

  return { data, error, loading };
}
