import { Suspense } from "react";
import { connection } from "next/server";
import Playground from "@tasks/03-order-feed/Playground";

// Задачи рендерятся на каждый запрос, а не при сборке:
// баги в коде задач не должны ломать pnpm build.
async function Task() {
  await connection();
  return <Playground />;
}

export default function Task03Page() {
  return (
    <Suspense fallback={<p>Загрузка…</p>}>
      <Task />
    </Suspense>
  );
}
