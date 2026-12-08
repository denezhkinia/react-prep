import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProductSearch from "./Solution";

const PHONES = [
  { id: 1, name: "iPhone 15", inStock: true, favorite: false },
  { id: 2, name: "Pixel 9", inStock: false, favorite: false },
];
const LAPTOPS = [{ id: 4, name: "MacBook Air", inStock: true, favorite: false }];

// Мок fetch: ответ и задержка зависят от параметров запроса, abort честно отклоняет промис.
function mockFetch(handler) {
  const fn = vi.fn(
    (url, { signal } = {}) =>
      new Promise((resolve, reject) => {
        const params = new URL(url, "http://localhost").searchParams;
        const { data, delay = 0 } = handler(params);
        const timer = setTimeout(
          () => resolve({ ok: true, status: 200, json: () => Promise.resolve(data) }),
          delay,
        );
        signal?.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(new DOMException("Aborted", "AbortError"));
        });
      }),
  );
  vi.stubGlobal("fetch", fn);
  return fn;
}

const byCategory = (params) => ({
  data: params.get("category") === "laptops" ? LAPTOPS : PHONES,
});

const wait = (ms) => act(() => new Promise((r) => setTimeout(r, ms)));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ProductSearch (Solution)", () => {
  it("показывает только товары в наличии", async () => {
    mockFetch(byCategory);
    render(<ProductSearch category="phones" />);

    expect(await screen.findByText("iPhone 15")).toBeInTheDocument();
    expect(screen.queryByText("Pixel 9")).not.toBeInTheDocument();
    expect(screen.getByText("Найдено: 1")).toBeInTheDocument();
  });

  it("не рендерит «0», когда товаров в наличии нет", async () => {
    mockFetch(() => ({ data: [{ id: 2, name: "Pixel 9", inStock: false }] }));
    const { container } = render(<ProductSearch category="phones" />);

    await screen.findByText("Товаров не найдено");
    expect(container.textContent).not.toMatch(/(^|\D)0(\D|$)/);
  });

  it("debounce: быстрый ввод даёт один запрос с последним значением", async () => {
    const fetchMock = mockFetch(byCategory);
    render(<ProductSearch category="phones" />);
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "i" } });
    fireEvent.change(input, { target: { value: "ip" } });
    fireEvent.change(input, { target: { value: "iph" } });
    await wait(500);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toContain("q=iph");
  });

  it("перезагружает товары при смене category", async () => {
    mockFetch(byCategory);
    const { rerender } = render(<ProductSearch category="phones" />);
    await screen.findByText("iPhone 15");

    rerender(<ProductSearch category="laptops" />);
    expect(await screen.findByText("MacBook Air")).toBeInTheDocument();
    expect(screen.queryByText("iPhone 15")).not.toBeInTheDocument();
  });

  it("race condition: медленный старый ответ не перезаписывает новый", async () => {
    mockFetch((params) =>
      params.get("q") === "old"
        ? { data: [{ id: 10, name: "Old result", inStock: true }], delay: 800 }
        : { data: [{ id: 11, name: "New result", inStock: true }], delay: 10 },
    );
    render(<ProductSearch category="phones" />);
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "old" } });
    await wait(350); // запрос "old" ушёл и висит
    fireEvent.change(input, { target: { value: "new" } });
    await wait(1000); // оба ответа уже пришли бы

    expect(screen.getByText("New result")).toBeInTheDocument();
    expect(screen.queryByText("Old result")).not.toBeInTheDocument();
  });

  it("показывает ошибку, если сервер ответил не 2xx", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve([]) })),
    );
    render(<ProductSearch category="phones" />);

    expect(await screen.findByText("Не удалось загрузить товары")).toBeInTheDocument();
  });

  it("переключает избранное", async () => {
    mockFetch(byCategory);
    render(<ProductSearch category="phones" />);
    await screen.findByText("iPhone 15");

    await userEvent.click(screen.getByRole("button", { name: "☆" }));
    expect(screen.getByRole("button", { name: "★" })).toBeInTheDocument();
  });

  it("снимает resize-listener при размонтировании", async () => {
    mockFetch(byCategory);
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<ProductSearch category="phones" />);
    await screen.findByText("iPhone 15");

    unmount();
    expect(removeSpy).toHaveBeenCalledWith("resize", expect.any(Function));
  });

  it("переключает compact по ширине окна", async () => {
    mockFetch(byCategory);
    render(<ProductSearch category="phones" />);
    const card = (await screen.findByText("iPhone 15")).closest(".card");

    await act(async () => {
      window.innerWidth = 1200;
      window.dispatchEvent(new Event("resize"));
    });
    expect(card).toHaveStyle({ fontSize: "16px" });

    await act(async () => {
      window.innerWidth = 400;
      window.dispatchEvent(new Event("resize"));
    });
    await waitFor(() => expect(card).toHaveStyle({ fontSize: "12px" }));
  });
});
