import type { z } from "zod";
import { env } from "@/shared/config";
import { ApiError } from "./api-error";

type QueryValue = string | number | boolean | null | undefined;

export type HttpOptions = Omit<RequestInit, "body"> & {
  /** Query-параметры: undefined/null пропускаются, значения кодируются. */
  query?: Record<string, QueryValue>;
  /** Тело запроса: сериализуется в JSON. */
  json?: unknown;
};

export function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const url = new URL(path, env.NEXT_PUBLIC_API_URL);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }
  return url.toString();
}

/**
 * Запрос к API с проверкой статуса и валидацией ответа через Zod.
 * Ошибки не ловим здесь: их обрабатывает вызывающий код (React Query, UI).
 */
export async function http<T>(
  path: string,
  schema: z.ZodType<T>,
  { query, json, headers, ...init }: HttpOptions = {},
): Promise<T> {
  const url = buildUrl(path, query);
  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(json !== undefined && { "Content-Type": "application/json" }),
      ...headers,
    },
    body: json !== undefined ? JSON.stringify(json) : undefined,
  });

  if (!res.ok) {
    throw new ApiError(res.status, url);
  }

  return schema.parse(await res.json());
}
