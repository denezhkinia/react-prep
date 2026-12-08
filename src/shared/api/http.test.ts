import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { ApiError } from "./api-error";
import { buildUrl, http } from "./http";

const schema = z.object({ id: z.number() });

function mockFetch(body: unknown, init: ResponseInit = {}) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), init));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("buildUrl", () => {
  it("кодирует query-параметры и пропускает пустые", () => {
    const url = new URL(buildUrl("/items", { q: "a&b c", page: 2, empty: undefined }));
    expect(url.pathname).toBe("/items");
    expect(url.searchParams.get("q")).toBe("a&b c");
    expect(url.searchParams.get("page")).toBe("2");
    expect(url.searchParams.has("empty")).toBe(false);
  });
});

describe("http", () => {
  it("возвращает данные, прошедшие схему", async () => {
    mockFetch({ id: 1 });
    await expect(http("/items/1", schema)).resolves.toEqual({ id: 1 });
  });

  it("бросает ApiError со статусом при неуспешном ответе", async () => {
    mockFetch({ message: "not found" }, { status: 404 });
    const error = await http("/items/404", schema).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(404);
  });

  it("бросает ошибку валидации, если ответ не совпал со схемой", async () => {
    mockFetch({ id: "oops" });
    await expect(http("/items/1", schema)).rejects.toThrow();
  });

  it("передаёт signal и сериализует json-тело", async () => {
    const fetchMock = mockFetch({ id: 1 });
    const controller = new AbortController();
    await http("/items", schema, { method: "POST", json: { a: 1 }, signal: controller.signal });

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(init.signal).toBe(controller.signal);
    expect(init.body).toBe('{"a":1}');
  });
});
