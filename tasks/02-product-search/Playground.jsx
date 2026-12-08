"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button";
import Solution from "./Solution";

export default function Playground() {
  const [category, setCategory] = useState("phones");
  const [mounted, setMounted] = useState(true);

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">02 — ProductSearch</h1>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setCategory("phones")}>phones</Button>
        <Button variant="outline" size="sm" onClick={() => setCategory("laptops")}>laptops</Button>
        <Button variant="outline" size="sm" onClick={() => setMounted(m => !m)}>
          {mounted ? "Размонтировать" : "Смонтировать"}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">category: {category}</p>
      {mounted && <Solution category={category} />}
    </main>
  );
}
