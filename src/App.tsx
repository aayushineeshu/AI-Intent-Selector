import React, { useState } from "react";
import Header from "./components/Header";
import Controls from "./components/Controls";
import IntentSelector from "./components/IntentSelector";
import SelectAllToggle from "./components/SelectAllToggle";
import intentsData from "./data/intents.json";
import { Intent } from "./types/Intent";

const App: React.FC = () => {
  const totalSteps = 3;
  const currentStep = 1;

  const [selectedIntentIds, setSelectedIntentIds] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedIntentIds((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((intentId) => intentId !== id)
        : [...prevSelected, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedIntentIds(intentsData.map((intent: Intent) => intent.id));
  };

  const handleDeselectAll = () => {
    setSelectedIntentIds([]);
  };

  const isPreviousDisabled = currentStep <= 1;
  const isNextDisabled = selectedIntentIds.length === 0;
  const allSelected = selectedIntentIds.length === intentsData.length;

  return (
    <div>
      <Header
        title="Select Pretrained Intents"
        currentStep={currentStep}
        totalSteps={totalSteps}
      />
      <SelectAllToggle
        areAllSelected={allSelected}
        selectAll={handleSelectAll}
        deselectAll={handleDeselectAll}
      />
      <IntentSelector
        intents={intentsData as Intent[]}
        selectedIntentIds={selectedIntentIds}
        onToggleSelect={toggleSelect}
      />
      <Controls
        onNext={() => {}}
        onPrevious={() => {}}
        isPreviousDisabled={isPreviousDisabled}
        isNextDisabled={isNextDisabled}
      />
    </div>
  );
};

export default App;
