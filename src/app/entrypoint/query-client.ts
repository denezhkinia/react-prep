import { isServer, QueryClient } from "@tanstack/react-query";
import { isApiError } from "@/shared/api";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        // 4xx — ошибка запроса, повтор не поможет; сеть и 5xx — пробуем ещё раз.
        retry: (failureCount, error) =>
          !(isApiError(error) && error.status >= 400 && error.status < 500) && failureCount < 2,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/** На сервере — новый клиент на каждый запрос, в браузере — один на всё приложение. */
export function getQueryClient(): QueryClient {
  if (isServer) return makeQueryClient();
  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}
