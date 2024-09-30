import React from "react";
import { Button, Box } from "@mui/material";

interface ControlsProps {
  onNext: () => void;
  onPrevious: () => void;
  isPreviousDisabled: boolean;
  isNextDisabled: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  onNext,
  onPrevious,
  isPreviousDisabled,
  isNextDisabled,
}) => (
  <div className="controls-sticky-container">
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "20px",
      }}
    >
      <Button
        variant="outlined"
        onClick={onPrevious}
        disabled={isPreviousDisabled}
      >
        Previous
      </Button>
      <Button
        variant="contained"
        color="primary"
        onClick={onNext}
        disabled={isNextDisabled}
      >
        Next
      </Button>
    </Box>
  </div>
);

export default Controls;
