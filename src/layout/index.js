import { Outlet, useLocation } from "react-router-dom";

import { Footer } from "./footer";
import { Navbar } from "./navbar";

export default function MasterLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar />
      <main className={`site-content${pathname === "/" ? " site-content--wide" : ""}`}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};