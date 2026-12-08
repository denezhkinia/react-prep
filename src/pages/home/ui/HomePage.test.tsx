import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "./HomePage";

describe("HomePage", () => {
  it("рендерит заголовок", () => {
    render(<HomePage />);
    expect(screen.getByText("Project starter")).toBeInTheDocument();
  });
});
