import { http } from "@/shared/api";
import { randomDelay } from "@/shared/lib/random-delay";
import { PAGE_SIZE, productListSchema, type ProductList } from "../model/schema";

export type FetchProductsParams = {
  /** Поиск по всему каталогу. Если задан, категория не учитывается. */
  q?: string;
  /** slug категории, например "smartphones". */
  category?: string;
  skip: number;
  signal?: AbortSignal;
};

export function fetchProducts({ q, category, skip, signal }: FetchProductsParams): Promise<ProductList> {
  let path = "/products";
  if (q) path = `/products/search?q=${q}`;
  else if (category) path = `/products/category/${category}`;

  return http(
    `${path}?limit=${PAGE_SIZE}&skip=${skip}&delay=${randomDelay()}`,
    productListSchema,
    { signal },
  );
}
