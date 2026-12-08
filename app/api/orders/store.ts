// In-memory хранилище для мок-API задачи 03.
// amount приходит строкой, как часто бывает с decimal из БД.

export type Order = {
  id: number;
  customer: string;
  amount: string;
  status: "new" | "paid" | "cancelled";
  createdAt: string;
};

const CUSTOMERS = ["Анна", "Борис", "Вера", "Глеб", "Дина", "Егор"];

let nextId = 106;

export const orders: Order[] = [
  { id: 101, customer: "Анна", amount: "1490.00", status: "new", createdAt: "2026-12-08T09:15:00Z" },
  { id: 102, customer: "Борис", amount: "320.50", status: "paid", createdAt: "2026-12-08T09:40:00Z" },
  { id: 103, customer: "Вера", amount: "5600.00", status: "new", createdAt: "2026-12-08T10:05:00Z" },
  { id: 104, customer: "Глеб", amount: "99.90", status: "cancelled", createdAt: "2026-12-08T08:30:00Z" },
  { id: 105, customer: "Дина", amount: "2100.00", status: "new", createdAt: "2026-12-08T10:20:00Z" },
];

// Иногда появляется новый заказ — чтобы polling было что подтягивать.
export function maybeAddOrder() {
  if (Math.random() < 0.3) {
    orders.push({
      id: nextId++,
      customer: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
      amount: (Math.round(Math.random() * 500000) / 100).toFixed(2),
      status: "new",
      createdAt: new Date().toISOString(),
    });
  }
}

export const delay = () =>
  new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 1200));
