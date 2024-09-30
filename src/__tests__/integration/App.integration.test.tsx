import { render, fireEvent, screen } from "@testing-library/react";
import App from "../../App";

describe("App Integration", () => {
  it("deselects all intents when 'Deselect All' is clicked", () => {
    render(<App />);

    const selectAllButton = screen.getByText("Select All");
    fireEvent.click(selectAllButton);

    const checkboxes = screen.getAllByRole("checkbox");

    checkboxes.forEach((checkbox) => {
      expect((checkbox as HTMLInputElement).checked).toBe(true);
    });

    const deselectAllButton = screen.getByText("Deselect All");
    fireEvent.click(deselectAllButton);

    checkboxes.forEach((checkbox) => {
      expect((checkbox as HTMLInputElement).checked).toBe(false);
    });
  });
});
