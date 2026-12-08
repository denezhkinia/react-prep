"use client";

import { useState } from "react";

// У карточки есть свой локальный стейт (заметка) —
// так видно, что происходит при key={index} после сортировки.
export function UserCard({ user, onSelect }) {
  const [note, setNote] = useState("");
  return (
    <div className="card" onClick={() => onSelect?.(user)}>
      <b>{user.name}</b>{" "}
      <input
        placeholder="заметка"
        value={note}
        onChange={e => setNote(e.target.value)}
      />
    </div>
  );
}
