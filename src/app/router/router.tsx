import { BrowserRouter, useRoutes } from "react-router-dom";
import { routeConfig } from "@shared/config/routeConfig";

const RouterInner = () => useRoutes(routeConfig);

export const AppRouter = () => (
  <BrowserRouter>
    <RouterInner />
  </BrowserRouter>
);
