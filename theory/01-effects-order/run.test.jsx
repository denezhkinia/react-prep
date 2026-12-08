// Запуск: pnpm theory 01
// Сначала запишите свой прогноз в PREDICTION.md, потом запускайте.

import { StrictMode } from "react";
import { act, render } from "@testing-library/react";
import { describe, it } from "vitest";
import { createScenario } from "./scenario";

// Каждый прогон получает свой журнал и свой экземпляр дерева.
let Parent = null;

function P(props) {
  return <Parent {...props} />;
}

function run(title, steps) {
  const lines = [];
  Parent = createScenario((line) => lines.push(line));
  let view;

  for (const [stepTitle, element] of steps) {
    lines.push(`--- ${stepTitle}`);
    act(() => {
      if (element === "unmount") view.unmount();
      else if (!view) view = render(element);
      else view.rerender(element);
    });
  }

  console.log(`\n===== ${title} =====\n${lines.join("\n")}\n`);
}

describe("Порядок рендера, ref и эффектов", () => {
  it("сценарии 1–4", () => {
    run("Без StrictMode", [
      ["1. Монтирование: <Parent show label='A' />", <P key="p" show label="A" />],
      ["2. Обновление: <Parent show label='B' />", <P key="p" show label="B" />],
      ["3. Обновление: <Parent show={false} label='B' />", <P key="p" show={false} label="B" />],
      ["4. Размонтирование", "unmount"],
    ]);
  });

  it("сценарий 5", () => {
    run("StrictMode", [
      [
        "5. Монтирование в <StrictMode> (так работает pnpm dev)",
        <StrictMode key="5">
          <P show label="A" />
        </StrictMode>,
      ],
    ]);
  });
});
