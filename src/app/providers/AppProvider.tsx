import { ReduxStoreProvider } from "./ReduxStoreProvider";
import { RouterProvider } from "./RouterProvider";
import { ThemeProvider } from "./ThemeProvider";
import { I18nProvider } from "./I18nProvider";
import { AppRouter } from "../router/router";

export const AppProvider = ({ children }: { children: React.ReactNode }) => (
  <ReduxStoreProvider>
    <I18nProvider>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </I18nProvider>
  </ReduxStoreProvider>
);
