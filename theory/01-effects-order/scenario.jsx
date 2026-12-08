import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Дерево для задачи «предскажи порядок».
 * log — функция, которая записывает строку в журнал.
 */
export function createScenario(log) {
  function Child({ label }) {
    const ref = useRef(null);
    log(`Child(${label}) render, ref=${ref.current ? "div" : "null"}`);

    useLayoutEffect(() => {
      log(`Child(${label}) layout effect, ref=${ref.current ? "div" : "null"}`);
      return () => log(`Child(${label}) layout cleanup`);
    }, [label]);

    useEffect(() => {
      log(`Child(${label}) effect`);
      return () => log(`Child(${label}) effect cleanup`);
    }, [label]);

    return <div ref={ref}>{label}</div>;
  }

  function Parent({ show, label }) {
    log("Parent render");

    // Без массива зависимостей
    useLayoutEffect(() => {
      log("Parent layout effect");
      return () => log("Parent layout cleanup");
    });

    useEffect(() => {
      log("Parent effect");
      return () => log("Parent effect cleanup");
    }, [label]);

    return (
      // Callback ref, объявленный прямо в JSX
      <section ref={(el) => log(`Parent ref: ${el ? "section" : "null"}`)}>
        {show && <Child label={label} />}
      </section>
    );
  }

  return Parent;
}
