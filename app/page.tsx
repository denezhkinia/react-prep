import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>React prep</h1>
      <p>Задачи «почини код». Условия — в папке <code>tasks/</code>.</p>
      <ul>
        <li>
          <Link href="/tasks/01">01 — UserList</Link>
        </li>
        <li>
          <Link href="/tasks/02">02 — ProductSearch</Link>
        </li>
      </ul>
    </main>
  );
}
