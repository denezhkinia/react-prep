// Мок-API для задачи 02. Случайная задержка, чтобы были видны race conditions.

const PRODUCTS = [
  { id: 1, name: "iPhone 15", category: "phones", inStock: true },
  { id: 2, name: "Pixel 9", category: "phones", inStock: false },
  { id: 3, name: "Galaxy S24", category: "phones", inStock: true },
  { id: 4, name: "MacBook Air", category: "laptops", inStock: true },
  { id: 5, name: "ThinkPad X1", category: "laptops", inStock: true },
  { id: 6, name: "Dell XPS 13", category: "laptops", inStock: false },
];

export async function GET(request: Request) {
  const url = new URL(request.url);
  const category = url.searchParams.get("category") ?? "";
  const q = (url.searchParams.get("q") ?? "").toLowerCase();

  await new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 1500));

  const result = PRODUCTS.filter(
    (p) =>
      (!category || p.category === category) &&
      p.name.toLowerCase().includes(q),
  ).map((p) => ({ ...p, favorite: false }));

  return Response.json(result);
}
