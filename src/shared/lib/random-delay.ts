import { API_MAX_DELAY_MS } from "@/shared/config";

/** Случайная задержка для параметра `delay` DummyJSON — чтобы были видны гонки запросов. */
export function randomDelay(): number {
  return Math.floor(Math.random() * API_MAX_DELAY_MS);
}
