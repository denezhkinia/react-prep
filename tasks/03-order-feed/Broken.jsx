"use client";

// Задача 03. Исходный код с багами — не исправлять, это эталон условия.
// Чините копию: Solution.jsx

import { useEffect, useState } from "react";
import { Alert, AlertDescription } from "@/shared/ui/alert";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";

const STATUS_COLOR = { new: "blue", paid: "green", cancelled: "red" };

export default function OrderFeed({ status }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [pinned, setPinned] = useState(JSON.parse(localStorage.getItem("pinned")));

  useEffect(async () => {
    try {
      const r = await fetch(`/api/orders?status=${status}`);
      setOrders(await r.json());
    } catch (e) {
      setError(e);
    }
  }, [status]);

  useEffect(() => {
    setInterval(() => {
      fetch(`/api/orders?status=${status}`)
        .then(r => r.json())
        .then(fresh =>
          setOrders([...orders, ...fresh.filter(o => !orders.some(x => x.id === o.id))])
        );
    }, 5000);
  }, []);

  useEffect(() => {
    setTotal(orders.reduce((sum, o) => sum + o.amount, 0));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("pinned", JSON.stringify(pinned));
  }, [pinned]);

  const togglePin = (id) => {
    setPinned(pinned.includes(id) ? pinned.filter(x => x !== id) : [...pinned, id]);
  };

  const markPaid = async (id) => {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: "paid" }),
    });
    setOrders(orders.map(o => (o.id === id ? { ...o, status: "paid" } : o)));
  };

  const sorted = orders.sort((a, b) => b.createdAt - a.createdAt);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Заказы: {sorted.length}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {sorted.map(order => (
          <div key={Math.random()} className="flex items-center gap-3 rounded-lg border p-3">
            <Checkbox
              checked={pinned.includes(order.id)}
              onCheckedChange={togglePin(order.id)}
            />
            <span className="flex-1">
              #{order.id} · {order.customer}
            </span>
            <Badge className={`bg-${STATUS_COLOR[order.status]}-500`}>{order.status}</Badge>
            <span className="w-24 text-right tabular-nums">{order.amount} ₽</span>
            {order.status === "new" && (
              <Button size="sm" onClick={() => markPaid(order.id)}>
                Оплачен
              </Button>
            )}
          </div>
        ))}
        <p className="text-right font-medium">Итого: {total} ₽</p>
      </CardContent>
    </Card>
  );
}
