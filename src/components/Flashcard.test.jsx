import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Flashcard from "./Flashcard.jsx";

const t = {
  flashcardLabel: (front) => `بطاقة: ${front}. اضغط Enter أو Space للقلب.`,
  cardShowing: (back) => (back ? "عرض الإجابة" : "عرض السؤال"),
};

const card = { id: "1", front: "Hello", back: "مرحباً" };

describe("Flashcard", () => {
  it("renders the front face", () => {
    render(<Flashcard card={card} t={t} />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("renders nothing when there is no card", () => {
    const { container } = render(<Flashcard card={null} t={t} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("flips on click", async () => {
    const user = userEvent.setup();
    render(<Flashcard card={card} t={t} />);
    const button = screen.getByRole("button", { name: /Hello/ });
    expect(button).toHaveAttribute("aria-pressed", "false");
    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("عرض الإجابة")).toBeInTheDocument();
  });

  it("flips on Escape", () => {
    render(<Flashcard card={card} t={t} />);
    const button = screen.getByRole("button", { name: /Hello/ });
    fireEvent.keyDown(button, { key: "Escape" });
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("swipes vertically to flip", () => {
    render(<Flashcard card={card} t={t} />);
    const button = screen.getByRole("button", { name: /Hello/ });
    fireEvent.touchStart(button, { touches: [{ clientX: 10, clientY: 10 }] });
    fireEvent.touchEnd(button, {
      changedTouches: [{ clientX: 10, clientY: 200 }],
    });
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("swipes horizontally to navigate", () => {
    const onNext = vi.fn();
    const onPrev = vi.fn();
    render(<Flashcard card={card} t={t} onNext={onNext} onPrev={onPrev} />);
    const button = screen.getByRole("button", { name: /Hello/ });

    fireEvent.touchStart(button, { touches: [{ clientX: 100, clientY: 10 }] });
    fireEvent.touchEnd(button, {
      changedTouches: [{ clientX: 30, clientY: 10 }],
    });
    expect(onNext).toHaveBeenCalledTimes(1);

    fireEvent.touchStart(button, { touches: [{ clientX: 30, clientY: 10 }] });
    fireEvent.touchEnd(button, {
      changedTouches: [{ clientX: 110, clientY: 10 }],
    });
    expect(onPrev).toHaveBeenCalledTimes(1);
  });

  it("ignores short taps", () => {
    const onNext = vi.fn();
    render(<Flashcard card={card} t={t} onNext={onNext} />);
    const button = screen.getByRole("button", { name: /Hello/ });
    fireEvent.touchStart(button, { touches: [{ clientX: 10, clientY: 10 }] });
    fireEvent.touchEnd(button, {
      changedTouches: [{ clientX: 20, clientY: 15 }],
    });
    expect(onNext).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-pressed", "false");
  });
});
