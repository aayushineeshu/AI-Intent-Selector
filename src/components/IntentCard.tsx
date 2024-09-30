import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Checkbox,
  IconButton,
  Collapse,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { Intent } from "../types/Intent";

interface IntentCardProps {
  intent: Intent;
  isSelected: boolean;
  isExpanded: boolean;
  onToggleSelect: (id: string) => void;
  onToggleExpand: () => void;
}

const IntentCard: React.FC<IntentCardProps> = ({
  intent,
  isSelected,
  isExpanded,
  onToggleSelect,
  onToggleExpand,
}) => {
  const exampleExpressions = intent.trainingData.expressions.slice(0, 1); // Always show 1 expression

  return (
    <Card className={`intent-card ${isSelected ? "selected" : ""}`}>
      <CardContent className="card-content">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "5px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <Checkbox
              checked={isSelected}
              onChange={() => onToggleSelect(intent.id)}
            />
            <Typography variant="h5" component="div">
              {intent.name}
            </Typography>
          </div>
          <IconButton onClick={onToggleExpand} data-testid="expand-icon">
            {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </div>

        {/* Show one example expression without collapse */}
        <div>
          <Typography variant="body2" color="text.secondary">
            {exampleExpressions[0]?.text}
          </Typography>
        </div>

        {/* Collapse for additional details */}
        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <div>
            <Typography variant="body2" color="text.secondary">
              {intent.description}
            </Typography>
            <div>
              <strong>Additional Example Expressions:</strong>
              <ul>
                {intent.trainingData.expressions.slice(1).map((expression) => (
                  <li key={expression.id}>{expression.text}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Reply:</strong>
              <Typography variant="body1">{intent.reply.text}</Typography>
            </div>
          </div>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default IntentCard;
