import Link from "next/link";

const TASKS = [
  { href: "/tasks/01", title: "01 — UserList", note: "уровень 1 ✅" },
  { href: "/tasks/02", title: "02 — ProductSearch", note: "уровень 2 ✅" },
  { href: "/tasks/03", title: "03 — OrderFeed", note: "уровень 2, shadcn/ui + Tailwind" },
  { href: "/catalog", title: "04 — Каталог на FSD", note: "DummyJSON, баги по слоям src/ — новый формат" },
];

export default function Home() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">React prep</h1>
      <p className="text-muted-foreground">
        Задачи «почини код». Условия — в папке <code>tasks/</code>.
      </p>
      <ul className="space-y-2">
        {TASKS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="font-medium underline-offset-4 hover:underline">
              {t.title}
            </Link>{" "}
            <span className="text-sm text-muted-foreground">{t.note}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
