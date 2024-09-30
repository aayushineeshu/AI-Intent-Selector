import { render, fireEvent } from "@testing-library/react";
import SelectAllToggle from "../components/SelectAllToggle";
import "@testing-library/jest-dom";

describe("SelectAllToggle Component", () => {
  const renderToggle = (
    areAllSelected: boolean,
    selectAll: jest.Mock,
    deselectAll: jest.Mock
  ) =>
    render(
      <SelectAllToggle
        areAllSelected={areAllSelected}
        selectAll={selectAll}
        deselectAll={deselectAll}
      />
    );

  test("renders correct button based on selection state", () => {
    const { getByText, rerender } = renderToggle(false, jest.fn(), jest.fn());
    expect(getByText("Select All")).toBeInTheDocument();

    rerender(
      <SelectAllToggle
        areAllSelected={true}
        selectAll={jest.fn()}
        deselectAll={jest.fn()}
      />
    );
    expect(getByText("Deselect All")).toBeInTheDocument();
  });

  test("triggers appropriate function on button click", () => {
    const selectAllMock = jest.fn();
    const deselectAllMock = jest.fn();

    const { getByText } = renderToggle(false, selectAllMock, deselectAllMock);
    fireEvent.click(getByText("Select All"));
    expect(selectAllMock).toHaveBeenCalled();

    renderToggle(true, selectAllMock, deselectAllMock);
    fireEvent.click(getByText("Deselect All"));
    expect(deselectAllMock).toHaveBeenCalled();
  });
});
