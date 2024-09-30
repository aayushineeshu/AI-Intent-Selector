import { render } from "@testing-library/react";
import Header from "../components/Header";
import "@testing-library/jest-dom";

describe("Header Component", () => {
  const renderHeader = (
    currentStep: number,
    totalSteps: number,
    title: string
  ) =>
    render(
      <Header currentStep={currentStep} totalSteps={totalSteps} title={title} />
    );

  test("renders title and step progress", () => {
    const { getByText, getByRole } = renderHeader(
      1,
      3,
      "Select Pretrained Intents"
    );

    expect(getByText("Select Pretrained Intents")).toBeInTheDocument();
    expect(getByText("Step 1 of 3")).toBeInTheDocument();

    const progressBar = getByRole("progressbar");
    expect(progressBar).toHaveAttribute("aria-valuenow", "33");
  });
});
