import { createTheme } from "@mui/material/styles";

// Palette: deep teal for trust (finance/operations), warm amber as the
// highlight, warm paper background, navy ink for dark sections.
const palette = {
  primary: { main: "#134E4A", dark: "#0B3330", light: "#2F6F69", contrastText: "#FFFFFF" },
  secondary: { main: "#D99A29", contrastText: "#1B1B1B" },
  accent: { main: "#D99A29", contrastText: "#1B1B1B" },
  ink: { main: "#13202B", contrastText: "#F4F1EA" },
  background: { default: "#F7F5F0", alt: "#EAF1EF", paper: "#FFFFFF" },
  text: { primary: "#16232B", secondary: "#4D5B61" },
  divider: "#DCE3E1",
};

const display = '"Fraunces", Georgia, serif';
const body = '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';

const theme = createTheme({
  palette,
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.02em" },
    h2: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.02em" },
    h3: { fontFamily: display, fontWeight: 600, letterSpacing: "-0.01em" },
    h4: { fontFamily: display, fontWeight: 600 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    overline: { fontWeight: 700, letterSpacing: "0.14em" },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 999, paddingInline: 22 } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { border: `1px solid ${palette.divider}`, borderRadius: 18 },
      },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 18 } },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
});

export default theme;
