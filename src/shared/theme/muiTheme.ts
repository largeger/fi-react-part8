import { createTheme } from "@mui/material/styles";

// Das originale Pixel & Bohne Theme aus Modul 06 & 07
export function buildMuiTheme(mode: "light" | "dark" = "light") {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: "#1e293b", // Slate-800
      },
      secondary: {
        main: "#06b6d4", // Cyan-500
      },
      background: {
        default: mode === "light" ? "#f8fafc" : "#0f172a",
        paper: mode === "light" ? "#ffffff" : "#1e293b",
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
          },
        },
      },
    },
  });
}
