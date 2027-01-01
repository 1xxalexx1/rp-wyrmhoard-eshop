import { Outlet } from "react-router";
import Header from "../components/general/Header";
import Footer from "../components/general/Footer";

function Layout() {
  return (
    <div className="bg-ink text-cream font-vt flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
