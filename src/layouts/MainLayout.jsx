import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="flex flex-col h-screen">
      {/* Navbar */}
      <Navbar />
      {/* Content */}
      <div className="content flex-1">
        <Outlet />
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}
