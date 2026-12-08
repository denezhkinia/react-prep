"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/button";
import Broken from "./Broken";
import Solution from "./Solution";

export default function Playground() {
  const [teamId, setTeamId] = useState("1");
  const [mounted, setMounted] = useState(true);
  const [variant, setVariant] = useState("broken");
  const UserList = variant === "broken" ? Broken : Solution;

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">01 — UserList</h1>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setVariant(v => (v === "broken" ? "solution" : "broken"))}>
          Сейчас: {variant}
        </Button>
        <Button variant="outline" size="sm" onClick={() => setTeamId("1")}>Команда 1</Button>
        <Button variant="outline" size="sm" onClick={() => setTeamId("2")}>Команда 2</Button>
        <Button variant="outline" size="sm" onClick={() => setMounted(m => !m)}>
          {mounted ? "Размонтировать" : "Смонтировать"}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">teamId: {teamId}</p>
      {mounted && <UserList key={variant} teamId={teamId} />}
    </main>
  );
}
