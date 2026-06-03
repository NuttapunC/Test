import RootLayout from "../components/RootLayout.jsx/RootLayout";
import CreatePage from "../pages/CreatePage";
import EditPage from "../pages/EditPage";
import HomePage from "../pages/HomePage";
import { createBrowserRouter } from "react-router";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "create", element: <CreatePage /> },
      { path: "edit/:nowId", element: <EditPage /> },
    ],
  },
]);
