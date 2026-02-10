// rrd
import { Outlet } from "react-router-dom";
// components
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-sky-50 shadow-sm">
        <Navbar />
      </header>

      {/* Main content */}
      <main className="myContainer grow px-4 sm:px-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 pt-5 pb-10 text-center text-gray-400">
        <Footer />
      </footer>
    </div>
  );
}
