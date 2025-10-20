import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import { ReduxStoreProvider } from "@app/providers/ReduxStoreProvider";
import { I18nProvider } from "@app/providers/I18nProvider";
import { worker } from "./mocks/browser";

async function prepare() {
  if (process.env.NODE_ENV === "development") {
    await worker.start();
  }
}

prepare().then(() => {
  createRoot(document.getElementById("root")!).render(
    <ReduxStoreProvider>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ReduxStoreProvider>
  );
});
