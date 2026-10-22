import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";

import { Footer } from "./footer";
import { Navbar } from "./navbar";

export default function MasterLayout() {
  return (
    <>
      <Navbar />
      <main className="site-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};