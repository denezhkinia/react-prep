import { delay, maybeAddOrder, orders } from "./store";

export async function GET(request: Request) {
  const status = new URL(request.url).searchParams.get("status") ?? "";
  await delay();
  maybeAddOrder();

  const result = orders.filter((o) => !status || status === "all" || o.status === status);
  return Response.json(result);
}
