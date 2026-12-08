"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button";
import Solution from "./Solution";

const STATUSES = ["all", "new", "paid", "cancelled"];

export default function Playground() {
  const [status, setStatus] = useState("all");
  const [mounted, setMounted] = useState(true);

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">03 — OrderFeed</h1>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map(s => (
          <Button
            key={s}
            size="sm"
            variant={s === status ? "default" : "outline"}
            onClick={() => setStatus(s)}
          >
            {s}
          </Button>
        ))}
        <Button size="sm" variant="secondary" onClick={() => setMounted(m => !m)}>
          {mounted ? "Размонтировать" : "Смонтировать"}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">status: {status}</p>
      {mounted && <Solution status={status} />}
    </main>
  );
}
