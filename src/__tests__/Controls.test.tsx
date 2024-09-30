import { render, fireEvent } from "@testing-library/react";
import Controls from "../components/Controls";
import "@testing-library/jest-dom";

describe("Controls Component", () => {
  const renderControls = (
    isPreviousDisabled: boolean,
    isNextDisabled: boolean
  ) =>
    render(
      <Controls
        onNext={jest.fn()}
        onPrevious={jest.fn()}
        isPreviousDisabled={isPreviousDisabled}
        isNextDisabled={isNextDisabled}
      />
    );

  test("triggers navigation functions", () => {
    const onNextMock = jest.fn();
    const onPreviousMock = jest.fn();

    const { getByText } = render(
      <Controls
        onNext={onNextMock}
        onPrevious={onPreviousMock}
        isPreviousDisabled={false}
        isNextDisabled={false}
      />
    );

    fireEvent.click(getByText("Next"));
    expect(onNextMock).toHaveBeenCalled();

    fireEvent.click(getByText("Previous"));
    expect(onPreviousMock).toHaveBeenCalled();
  });

  test("disables buttons as expected", () => {
    const { getByText } = renderControls(true, true);

    expect(getByText("Previous")).toBeDisabled();
    expect(getByText("Next")).toBeDisabled();
  });
});
