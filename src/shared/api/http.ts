import type { z } from "zod";
import { API_BASE_URL } from "@/shared/config";

/**
 * Запрос к API с валидацией ответа через Zod-схему.
 * Тип результата выводится из схемы.
 */
export async function http<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, init);
  const data = await res.json();
  return schema.parse(data);
}
