import { createBrowserRouter, Navigate } from "react-router-dom";
import { RootLayout } from "./layout/RootLayout";
import { DependenciesPage } from "./pages/DependenciesPage";
import { IncidentPage } from "./pages/IncidentPage";
import { SprintRiskPage } from "./pages/SprintRiskPage";
import { UnblockPage } from "./pages/UnblockPage";

/**
 * All URL paths live in one place.
 * `RootLayout` wraps every screen (navbar + page area).
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <SprintRiskPage /> },
      { path: "sprint-risk", element: <SprintRiskPage /> },
      { path: "incidents", element: <IncidentPage /> },
      { path: "dependencies", element: <DependenciesPage /> },
      { path: "unblock", element: <UnblockPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
