// @vitest-environment node
// Client Components тоже рендерятся на сервере: здесь нет window, как в Next.js при SSR.
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ProductSearch from "./Solution";

describe("ProductSearch SSR (Solution)", () => {
  it("рендерится на сервере без обращения к window", () => {
    expect(typeof window).toBe("undefined");
    expect(() => renderToString(<ProductSearch category="phones" />)).not.toThrow();
  });
});
