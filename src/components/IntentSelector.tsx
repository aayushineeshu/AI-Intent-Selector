import React, { useState, useEffect } from "react";
import IntentCard from "./IntentCard";
import { Intent } from "../types/Intent";
import "../styles/intentSelector.css";

interface IntentSelectorProps {
  intents: Intent[];
  selectedIntentIds: string[];
  onToggleSelect: (id: string) => void;
}

const IntentSelector: React.FC<IntentSelectorProps> = ({
  intents,
  selectedIntentIds,
  onToggleSelect,
}) => {
  const [expandedCardIds, setExpandedCardIds] = useState<string[]>([]);

  // Expand the first card by default when the component mounts
  useEffect(() => {
    if (intents.length > 0) {
      setExpandedCardIds([intents[0].id]);
    }
  }, [intents]);

  // Function to toggle the expansion of a specific card
  const toggleExpandCard = (id: string) => {
    setExpandedCardIds((prevIds) =>
      prevIds.includes(id)
        ? prevIds.filter((expandedId) => expandedId !== id)
        : [...prevIds, id]
    );
  };

  return (
    <div className="intent-list-container">
      {intents.map((intent) => (
        <IntentCard
          key={intent.id}
          intent={intent}
          isSelected={selectedIntentIds.includes(intent.id)}
          onToggleSelect={onToggleSelect}
          isExpanded={expandedCardIds.includes(intent.id)}
          onToggleExpand={() => toggleExpandCard(intent.id)}
        />
      ))}
    </div>
  );
};

export default IntentSelector;
