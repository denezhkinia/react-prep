import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import UserList from "./Solution";

const TEAMS = {
  1: [
    { id: 1, name: "Zoe" },
    { id: 2, name: "Anna" },
  ],
  2: [{ id: 3, name: "Oleg" }],
};

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn((url) => {
      const teamId = url.split("/")[3];
      return Promise.resolve({ ok: true, json: () => Promise.resolve(TEAMS[teamId]) });
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("UserList (Solution)", () => {
  it("сортирует пользователей по имени", async () => {
    render(<UserList teamId="1" />);
    await screen.findByText("Zoe");

    await userEvent.click(screen.getByRole("button", { name: "Sort" }));

    const names = screen.getAllByText(/Zoe|Anna/).map((el) => el.textContent);
    expect(names).toEqual(["Anna", "Zoe"]);
  });

  it("перезагружает данные при смене teamId", async () => {
    const { rerender } = render(<UserList teamId="1" />);
    await screen.findByText("Zoe");

    rerender(<UserList teamId="2" />);
    await waitFor(() => expect(screen.getByText("Oleg")).toBeInTheDocument());
  });

  it("таймер увеличивается каждую секунду и очищается при размонтировании", async () => {
    vi.useFakeTimers();
    const clearSpy = vi.spyOn(globalThis, "clearInterval");
    const { unmount } = render(<UserList teamId="1" />);

    await act(() => vi.advanceTimersByTimeAsync(3000));
    expect(screen.getByText("Seconds: 3")).toBeInTheDocument();

    unmount();
    expect(clearSpy).toHaveBeenCalled();
  });
});
