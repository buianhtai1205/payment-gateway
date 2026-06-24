import ReactDOM from "react-dom/client";
import { ThemeProvider, CssBaseline } from "@mui/material";

import AppRouter from "./app/router/AppRouter";
import QueryProvider from "./app/providers/QueryProvider";
import { theme } from "./app/theme/theme";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />

    <QueryProvider>
      <AppRouter />
    </QueryProvider>
  </ThemeProvider>
);