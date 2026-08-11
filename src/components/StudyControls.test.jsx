import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StudyControls from "./StudyControls.jsx";

const t = { previous: "السابق", shuffle: "خلط", next: "التالي" };

describe("StudyControls", () => {
  it("wires previous, shuffle, and next to their handlers", async () => {
    const user = userEvent.setup();
    const onPrev = vi.fn();
    const onNext = vi.fn();
    const onShuffle = vi.fn();
    render(
      <StudyControls
        onPrev={onPrev}
        onNext={onNext}
        onShuffle={onShuffle}
        disabled={false}
        t={t}
      />
    );

    await user.click(screen.getByRole("button", { name: "السابق" }));
    await user.click(screen.getByRole("button", { name: "خلط" }));
    await user.click(screen.getByRole("button", { name: "التالي" }));

    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onShuffle).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("disables all controls when disabled", () => {
    render(<StudyControls t={t} disabled />);
    expect(screen.getByRole("button", { name: "السابق" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "خلط" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "التالي" })).toBeDisabled();
  });
});
