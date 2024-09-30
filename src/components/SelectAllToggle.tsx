import React from "react";
import { Box, Button } from "@mui/material";

interface SelectAllToggleProps {
  areAllSelected: boolean;
  selectAll: () => void;
  deselectAll: () => void;
}

const SelectAllToggle: React.FC<SelectAllToggleProps> = ({
  areAllSelected,
  selectAll,
  deselectAll,
}) => (
  <div className="controls-sticky-container">
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Button
        variant="contained"
        color="primary"
        onClick={areAllSelected ? deselectAll : selectAll}
      >
        {areAllSelected ? "Deselect All" : "Select All"}
      </Button>
    </Box>
  </div>
);

export default SelectAllToggle;
