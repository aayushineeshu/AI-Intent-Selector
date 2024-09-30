import React from "react";
import { AppBar, Toolbar, Typography, LinearProgress } from "@mui/material";

interface HeaderProps {
  currentStep: number;
  totalSteps: number;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ currentStep, totalSteps, title }) => (
  <AppBar position="sticky">
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        {title}
      </Typography>
      <Typography variant="body1">
        Step {currentStep} of {totalSteps}
      </Typography>
    </Toolbar>
    <LinearProgress
      variant="determinate"
      value={(currentStep / totalSteps) * 100}
    />
  </AppBar>
);

export default Header;
