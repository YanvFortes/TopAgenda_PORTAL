import { createTheme } from "@mui/material/styles";

export function getMuiTheme(mode: "light" | "dark") {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: "#111111",
      },
    },
    shape: {
      borderRadius: 12,
    },
  });
}