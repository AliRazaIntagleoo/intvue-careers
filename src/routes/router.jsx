import { createBrowserRouter, Navigate } from "react-router-dom";

import VacancyDetail from "../pages/VacancyDetail";
import Home from "../pages/Home";
import ApplyForm from "../pages/ApplyForm";
import Layout from "../layout/Layout";
import ErrorPage from "../pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
        errorElement: <ErrorPage />,
      },
      { path: "404", element: <ErrorPage /> },
      { path: "*", element: <Navigate to="/404" /> },
      {
        path: "/vacancy/:id",
        element: <VacancyDetail />,
      },
      {
        path: "/vacancy/:id/form",
        element: <ApplyForm />,
      },
    ],
  },
]);
export default router;
