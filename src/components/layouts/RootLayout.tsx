import Navbar from "../Navbar";
import Footer from "../Footer";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 h-18">
        <Navbar />
      </header>

      <main className="flex-1 pt-18">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default RootLayout;
