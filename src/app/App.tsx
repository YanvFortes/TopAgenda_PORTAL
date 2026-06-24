import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { AuthProvider } from "../core/auth/AuthContext";
import { useSyncTheme } from "../core/theme/useSyncTheme";
import { Toaster } from "react-hot-toast";

function App() {
  useSyncTheme();

  return (
    <>
      <Toaster position="top-right" />

      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;