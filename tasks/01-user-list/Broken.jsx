"use client";

// Задача 01. Исходный код с багами — не исправлять, это эталон условия.
// Исправленная версия: Solution.jsx

import { useEffect, useState } from "react";
import { UserCard } from "./helpers";

export default function UserList({ teamId }) {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch(`/api/teams/${teamId}/users`)
      .then(r => r.json())
      .then(data => setUsers(data));
  }, []);

  useEffect(() => {
    setInterval(() => setCount(count + 1), 1000);
  }, []);

  const sortByName = () => {
    users.sort((a, b) => a.name.localeCompare(b.name));
    setUsers(users);
  };

  return (
    <div>
      <p>Seconds: {count}</p>
      <button onClick={sortByName}>Sort</button>
      {users.map((u, i) => <UserCard key={i} user={u} onSelect={() => {}} />)}
    </div>
  );
}
