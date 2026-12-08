"use client";

import { useState } from "react";
import Solution from "./Solution";

export default function Playground() {
  const [category, setCategory] = useState("phones");
  const [mounted, setMounted] = useState(true);

  return (
    <main>
      <h1>02 — ProductSearch</h1>
      <p>
        <button onClick={() => setCategory("phones")}>phones</button>
        <button onClick={() => setCategory("laptops")}>laptops</button>
        <button onClick={() => setMounted(m => !m)}>
          {mounted ? "Размонтировать" : "Смонтировать"}
        </button>
      </p>
      <p>category: {category}</p>
      {mounted && <Solution category={category} />}
    </main>
  );
}
