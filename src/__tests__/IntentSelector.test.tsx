import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import IntentSelector from "../components/IntentSelector";
import { Intent } from "../types/Intent";

describe("IntentSelector", () => {
  const mockIntents: Intent[] = [
    {
      id: "1",
      name: "Intent 1",
      description: "Description 1",
      trainingData: {
        expressions: [{ id: "exp1", text: "Expression 1" }],
      },
      reply: { id: "reply1", text: "Reply 1" },
    },
    {
      id: "2",
      name: "Intent 2",
      description: "Description 2",
      trainingData: {
        expressions: [{ id: "exp2", text: "Expression 2" }],
      },
      reply: { id: "reply2", text: "Reply 2" },
    },
  ];

  it("renders all intent cards", () => {
    render(
      <IntentSelector
        intents={mockIntents}
        selectedIntentIds={[]}
        onToggleSelect={() => {}}
      />
    );

    expect(screen.getByText("Intent 1")).toBeInTheDocument();
    expect(screen.getByText("Intent 2")).toBeInTheDocument();
  });

  it("toggles the expansion of intent cards", async () => {
    render(
      <IntentSelector
        intents={mockIntents}
        selectedIntentIds={[]}
        onToggleSelect={() => {}}
      />
    );

    expect(screen.getByText("Description 1")).toBeInTheDocument();

    fireEvent.click(screen.getAllByTestId("expand-icon")[0]);

    await waitFor(() => {
      expect(screen.queryByText("Description 1")).toBeNull();
    });

    fireEvent.click(screen.getAllByTestId("expand-icon")[0]);

    await waitFor(() => {
      expect(screen.getByText("Description 1")).toBeInTheDocument();
    });
  });

  it("selects an intent when the checkbox is clicked", () => {
    const onToggleSelect = jest.fn();
    render(
      <IntentSelector
        intents={mockIntents}
        selectedIntentIds={[]}
        onToggleSelect={onToggleSelect}
      />
    );

    const checkboxes = screen.getAllByRole("checkbox");

    fireEvent.click(checkboxes[0]);
    expect(onToggleSelect).toHaveBeenCalledWith("1");

    fireEvent.click(checkboxes[1]);
    expect(onToggleSelect).toHaveBeenCalledWith("2");
  });
});
