"use client";

import { useEffect, useState } from "react";
import { UserCard } from "./helpers";

export default function UserList({ teamId }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`/api/teams/${teamId}/users`, { signal: ctrl.signal })
      .then(r => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(data => {
        setError(null);
        setUsers(data);
      })
      .catch(e => {
        if (e.name !== "AbortError") setError(e);
      });
    return () => ctrl.abort();
  }, [teamId]);

  useEffect(() => {
    const id = setInterval(() => setCount(c => c + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const sortByName = () =>
    setUsers(prev => [...prev].sort((a, b) => a.name.localeCompare(b.name)));

  if (error) return <p>Ошибка загрузки</p>;
  return (
    <div>
      <p>Seconds: {count}</p>
      <button onClick={sortByName}>Sort</button>
      {users.map(u => <UserCard key={u.id} user={u} />)}
    </div>
  );
}
