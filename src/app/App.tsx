import { AppProvider } from "./providers/AppProvider";
import { AppRouter } from "./router/router";

const App = () => (
  <AppProvider>
    <AppRouter />
  </AppProvider>
);

export default App;
