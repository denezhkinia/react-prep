"use client";

import { useState } from "react";

// У карточки есть свой локальный стейт (заметка) —
// так видно, что происходит при key={index} после сортировки.
export function UserCard({ user, onSelect }) {
  const [note, setNote] = useState("");
  return (
    <div
      className="card my-2 flex items-center gap-3 rounded-lg border p-3"
      onClick={() => onSelect?.(user)}
    >
      <b>{user.name}</b>{" "}
      <input
        className="rounded-md border px-2 py-1 text-sm"
        placeholder="заметка"
        value={note}
        onChange={e => setNote(e.target.value)}
      />
    </div>
  );
}
