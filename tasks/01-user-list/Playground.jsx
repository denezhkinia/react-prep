"use client";

import { useState } from "react";
import Broken from "./Broken";
import Solution from "./Solution";

export default function Playground() {
  const [teamId, setTeamId] = useState("1");
  const [mounted, setMounted] = useState(true);
  const [variant, setVariant] = useState("broken");
  const UserList = variant === "broken" ? Broken : Solution;

  return (
    <main>
      <h1>01 — UserList</h1>
      <p>
        <button onClick={() => setVariant(v => (v === "broken" ? "solution" : "broken"))}>
          Сейчас: {variant}
        </button>
        <button onClick={() => setTeamId("1")}>Команда 1</button>
        <button onClick={() => setTeamId("2")}>Команда 2</button>
        <button onClick={() => setMounted(m => !m)}>
          {mounted ? "Размонтировать" : "Смонтировать"}
        </button>
      </p>
      <p>teamId: {teamId}</p>
      {mounted && <UserList key={variant} teamId={teamId} />}
    </main>
  );
}
