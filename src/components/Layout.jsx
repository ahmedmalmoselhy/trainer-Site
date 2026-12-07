import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import WhatsAppButton from "./WhatsAppButton.jsx";
import CtaBanner from "./CtaBanner.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();
  const hideCta = pathname === "/assessment" || pathname === "/contact";

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
        {!hideCta && <CtaBanner />}
      </main>
      <Footer />
      {pathname !== "/assessment" && <WhatsAppButton />}
    </>
  );
}
