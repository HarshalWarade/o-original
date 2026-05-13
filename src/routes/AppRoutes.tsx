import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "../components/layouts/RootLayout";
import PortfolioHero from "../components/PortfolioHero";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <PortfolioHero />,
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
