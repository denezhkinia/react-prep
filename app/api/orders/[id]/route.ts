import { delay, orders, type Order } from "../store";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json().catch(() => ({}))) as Partial<Order>;
  await delay();

  const order = orders.find((o) => o.id === Number(id));
  if (!order) {
    return Response.json({ error: "Order not found" }, { status: 404 });
  }
  if (body.status) order.status = body.status;
  return Response.json(order);
}
