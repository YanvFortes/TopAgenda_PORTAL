import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { useThemeStore } from "../theme/themeStore";
import { getMuiTheme } from "../theme/muiTheme";
import { useSyncTheme } from "../theme/useSyncTheme";
import { AuthProvider } from "../auth/AuthContext";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((state) => state.theme);

  useSyncTheme();

  const muiTheme = getMuiTheme(theme);

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <AuthProvider>{children}</AuthProvider>
    </MuiThemeProvider>
  );
}