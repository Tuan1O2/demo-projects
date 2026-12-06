import { createBrowserRouter } from "react-router-dom";

import Home from "@pages/Home";

const publicRoutes = createBrowserRouter([
  // Home
  { path: "/", element: <Home /> },

  // Preview CV
  {
    path: "/preview-cv",
    lazy: async () => {
      const { default: Component } = await import("@pages/PreviewCV");
      return { Component };
    },
  },
]);

const privateRoutes = [];

export { publicRoutes, privateRoutes };
