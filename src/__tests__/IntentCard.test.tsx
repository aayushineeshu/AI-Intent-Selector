import { render, screen, fireEvent } from "@testing-library/react";
import IntentCard from "../components/IntentCard";
import { Intent } from "../types/Intent";

const mockIntent: Intent = {
  id: "1",
  name: "Test Intent",
  description: "This is a test intent",
  trainingData: {
    expressions: [
      { id: "exp1", text: "Test expression 1" },
      { id: "exp2", text: "Test expression 2" },
    ],
  },
  reply: {
    id: "reply1",
    text: "Test reply",
  },
};

describe("IntentCard", () => {
  it("renders intent name and example expression", () => {
    render(
      <IntentCard
        intent={mockIntent}
        isSelected={false}
        isExpanded={false}
        onToggleSelect={() => {}}
        onToggleExpand={() => {}}
      />
    );

    expect(screen.getByText("Test Intent")).toBeInTheDocument();
    expect(screen.getByText("Test expression 1")).toBeInTheDocument();
  });

  it("calls onToggleSelect when checkbox is clicked", () => {
    const onToggleSelect = jest.fn();
    render(
      <IntentCard
        intent={mockIntent}
        isSelected={false}
        isExpanded={false}
        onToggleSelect={onToggleSelect}
        onToggleExpand={() => {}}
      />
    );

    fireEvent.click(screen.getByRole("checkbox"));
    expect(onToggleSelect).toHaveBeenCalledWith("1");
  });

  it("toggles expansion when the expand icon is clicked", () => {
    const onToggleExpand = jest.fn();
    render(
      <IntentCard
        intent={mockIntent}
        isSelected={false}
        isExpanded={false}
        onToggleSelect={() => {}}
        onToggleExpand={onToggleExpand}
      />
    );

    fireEvent.click(screen.getByTestId("expand-icon"));
    expect(onToggleExpand).toHaveBeenCalled();
  });

  it("shows additional details when expanded", () => {
    render(
      <IntentCard
        intent={mockIntent}
        isSelected={false}
        isExpanded={true}
        onToggleSelect={() => {}}
        onToggleExpand={() => {}}
      />
    );

    expect(screen.getByText("This is a test intent")).toBeInTheDocument();
    expect(screen.getByText("Test expression 2")).toBeInTheDocument();
    expect(screen.getByText("Test reply")).toBeInTheDocument();
  });
});
