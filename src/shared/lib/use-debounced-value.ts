"use client";

import { useEffect, useState } from "react";

/** Возвращает value, но обновляет его не чаще, чем раз в delay мс после последнего изменения. */
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    setTimeout(() => setDebounced(value), delay);
  }, [value]);

  return debounced;
}
