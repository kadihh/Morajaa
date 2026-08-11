import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});

async function addCard(user, front, back) {
  await user.type(screen.getByLabelText("نص وجه البطاقة"), front);
  await user.type(screen.getByLabelText("نص ظهر البطاقة"), back);
  await user.click(
    screen.getByRole("button", { name: /^(أضف بطاقة|تمت الإضافة)/ })
  );
}

function deckList() {
  return screen.getByText(/^المجموعة \(\d+\)$/).closest("aside");
}

describe("App", () => {
  it("shows an empty state when the deck is empty", () => {
    render(<App />);
    expect(screen.getByText(/المجموعة فارغة/)).toBeInTheDocument();
  });

  it("adds a card and hides its answer in the list", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addCard(user, "سؤال", "جواب");

    const list = deckList();
    expect(within(list).getByText("سؤال")).toBeInTheDocument();
    expect(within(list).queryByText("جواب")).not.toBeInTheDocument();
    expect(screen.getByText("بطاقة 1 من 1")).toBeInTheDocument();
  });

  it("navigates forward and backward", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addCard(user, "سؤال 1", "جواب 1");
    await addCard(user, "سؤال 2", "جواب 2");

    expect(screen.getByText("بطاقة 1 من 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "التالي" }));
    expect(screen.getByText("بطاقة 2 من 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "السابق" }));
    expect(screen.getByText("بطاقة 1 من 2")).toBeInTheDocument();
  });

  it("shuffles the deck", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addCard(user, "أ", "1");
    await addCard(user, "ب", "2");
    await addCard(user, "ج", "3");

    await user.click(screen.getByRole("button", { name: "خلط" }));
    expect(screen.getByText("بطاقة 1 من 3")).toBeInTheDocument();
  });

  it("deletes a card", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addCard(user, "سؤال", "جواب");
    expect(screen.getByText("بطاقة 1 من 1")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "حذف" }));
    expect(screen.getByText(/المجموعة فارغة/)).toBeInTheDocument();
  });

  it("clamps progress after deleting the last visible card", async () => {
    const user = userEvent.setup();
    render(<App />);

    await addCard(user, "أ", "1");
    await addCard(user, "ب", "2");
    await addCard(user, "ج", "3");

    await user.click(screen.getByRole("button", { name: "التالي" }));
    await user.click(screen.getByRole("button", { name: "التالي" }));
    expect(screen.getByText("بطاقة 3 من 3")).toBeInTheDocument();

    const list = deckList();
    await user.click(within(list).getAllByRole("button", { name: "حذف" })[2]);
    expect(screen.getByText("بطاقة 2 من 2")).toBeInTheDocument();
  });

  it("toggles dark mode", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    await user.click(
      screen.getByRole("button", { name: "التبديل إلى الوضع الداكن" })
    );
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
