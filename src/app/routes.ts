import { createBrowserRouter } from "react-router";
import { AppLayout } from "./layout";
import { Home } from "./pages/Home";
import { Models } from "./pages/Models";
import { ModelDetail } from "./pages/ModelDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: Home },
      { path: "modelos", Component: Models },
      { path: "modelos/:id", Component: ModelDetail },
    ],
  },
]);
