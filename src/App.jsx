// rrd
import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
// layout
import MainLayout from "./layout/MainLayout";
// pages
import Home from "./pages/Home";
import Users from "./pages/Users";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import ProtectedRoutes from "./components/ProtectedRoutes";
// zustand
import { useUserApp } from "./zustand";
import { useAuth } from "./hooks/useAuth";

function App() {
  useAuth();
  const user = useUserApp((state) => state.user);
  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoutes user={user}>
          <MainLayout />
        </ProtectedRoutes>
      ),
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/users",
          element: <Users />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
      ],
    },
    {
      path: "/signIn",
      element: user ? <Navigate to="/" /> : <SignIn />,
    },
    {
      path: "/register",
      element: user ? <Navigate to="/" /> : <Register />,
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
