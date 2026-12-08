import { http } from "@/shared/api";
import { categoryListSchema, type Category } from "../model/schema";

export function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  return http("/products/categories", categoryListSchema, { signal });
}
