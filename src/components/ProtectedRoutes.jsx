import { Navigate } from "react-router-dom";
import { useUserApp } from "../zustand";
import { Atom } from "react-loading-indicators";

function ProtectedRoutes({ children }) {
  const { user, authLoading } = useUserApp();

  if (!authLoading) {
    return (
      <div>
        <h1 className="flex h-screen items-center justify-center gap-5 text-6xl font-black">
          <span>
            <Atom color="#000" size="medium" text="" textColor="" />
          </span>
        </h1>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/register" replace />;
  }

  return children;
}

export default ProtectedRoutes;
