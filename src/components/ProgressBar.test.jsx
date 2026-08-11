import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ProgressBar from "./ProgressBar.jsx";

const t = { cardOf: (cur, tot) => `بطاقة ${cur} من ${tot}` };

describe("ProgressBar", () => {
  it("shows the current position and percentage", () => {
    render(<ProgressBar current={2} total={3} t={t} />);
    expect(screen.getByText("بطاقة 2 من 3")).toBeInTheDocument();
    expect(screen.getByText("67%")).toBeInTheDocument();
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "2");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "3");
  });

  it("renders nothing for an empty deck", () => {
    const { container } = render(<ProgressBar current={1} total={0} t={t} />);
    expect(container).toBeEmptyDOMElement();
  });
});
