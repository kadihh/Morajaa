import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DeckManager from "./DeckManager.jsx";

const t = {
  addCard: "أضف بطاقة",
  frontPlaceholder: "المقدمة",
  backPlaceholder: "الظهر",
  frontLabel: "نص وجه البطاقة",
  backLabel: "نص ظهر البطاقة",
  addBtn: "أضف بطاقة",
  addedBtn: "تمت الإضافة",
  deckTitle: "المجموعة",
  delete: "حذف",
  noCards: "لا توجد بطاقات بعد.",
};

const CARD = { id: "1", front: "السؤال", back: "الجواب" };

describe("DeckManager", () => {
  it("adds a card with trimmed front and back", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<DeckManager cards={[]} onAdd={onAdd} t={t} />);

    await user.type(screen.getByLabelText("نص وجه البطاقة"), "  سؤال  ");
    await user.type(screen.getByLabelText("نص ظهر البطاقة"), "جواب");
    await user.click(screen.getByRole("button", { name: "أضف بطاقة" }));

    expect(onAdd).toHaveBeenCalledWith({ front: "سؤال", back: "جواب" });
  });

  it("does not add a card when a field is empty", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<DeckManager cards={[]} onAdd={onAdd} t={t} />);

    await user.type(screen.getByLabelText("نص وجه البطاقة"), "   ");
    await user.click(screen.getByRole("button", { name: "أضف بطاقة" }));

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("shows the front but hides the answer in the list", () => {
    render(<DeckManager cards={[CARD]} t={t} />);
    expect(screen.getByText("السؤال")).toBeInTheDocument();
    expect(screen.queryByText("الجواب")).not.toBeInTheDocument();
  });

  it("deletes a card by id", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<DeckManager cards={[CARD]} onDelete={onDelete} t={t} />);

    await user.click(screen.getByRole("button", { name: "حذف" }));
    expect(onDelete).toHaveBeenCalledWith("1");
  });

  it("selects a card by index", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<DeckManager cards={[CARD]} onSelect={onSelect} t={t} />);

    await user.click(screen.getByRole("button", { name: "السؤال" }));
    expect(onSelect).toHaveBeenCalledWith(0);
  });

  it("shows the empty state", () => {
    render(<DeckManager cards={[]} t={t} />);
    expect(screen.getByText("لا توجد بطاقات بعد.")).toBeInTheDocument();
  });
});
