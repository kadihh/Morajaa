import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Toolbar from "./Toolbar.jsx";

const t = {
  toggleThemeAria: (mode) =>
    mode === "dark" ? "التبديل إلى الفاتح" : "التبديل إلى الداكن",
  exportJson: "تصدير JSON",
  importJson: "استيراد JSON",
  selectJson: "يرجى اختيار ملف JSON صالح.",
};

function setup(props) {
  const onExport = vi.fn();
  const onImport = vi.fn();
  const onImportError = vi.fn();
  const onToggleTheme = vi.fn();
  const { container } = render(
    <Toolbar
      onExport={onExport}
      onImport={onImport}
      onImportError={onImportError}
      importError={null}
      disabled={false}
      theme="dark"
      onToggleTheme={onToggleTheme}
      t={t}
      {...props}
    />
  );
  return {
    onExport,
    onImport,
    onImportError,
    onToggleTheme,
    container,
    fileInput: container.querySelector('input[type="file"]'),
  };
}

describe("Toolbar", () => {
  it("exports when the export button is clicked", async () => {
    const user = userEvent.setup();
    const { onExport } = setup();
    await user.click(screen.getByRole("button", { name: "تصدير JSON" }));
    expect(onExport).toHaveBeenCalledTimes(1);
  });

  it("disables export when disabled", () => {
    setup({ disabled: true });
    expect(screen.getByRole("button", { name: "تصدير JSON" })).toBeDisabled();
  });

  it("imports a selected JSON file", () => {
    const { onImport, fileInput } = setup();
    fireEvent.change(fileInput, {
      target: { files: [new File([JSON.stringify([])], "deck.json")] },
    });
    expect(onImport).toHaveBeenCalledTimes(1);
  });

  it("rejects non-JSON files", () => {
    const { onImport, onImportError, fileInput } = setup();
    fireEvent.change(fileInput, {
      target: { files: [new File(["x"], "deck.txt")] },
    });
    expect(onImportError).toHaveBeenCalledWith("يرجى اختيار ملف JSON صالح.");
    expect(onImport).not.toHaveBeenCalled();
  });

  it("toggles the theme", async () => {
    const user = userEvent.setup();
    const { onToggleTheme } = setup();
    await user.click(
      screen.getByRole("button", { name: "التبديل إلى الفاتح" })
    );
    expect(onToggleTheme).toHaveBeenCalledTimes(1);
  });
});
