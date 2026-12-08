import { z } from "zod";

/**
 * Публичные переменные окружения, проверенные при старте.
 * NEXT_PUBLIC_* Next.js встраивает в клиентский бандл, поэтому читаем их явно.
 */
const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url().default("https://dummyjson.com"),
});

export const env = envSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
