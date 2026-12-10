import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { StickyCta } from "./StickyCta";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { PageWallpaper } from "./PageWallpaper";

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <PageWallpaper />
      <div className="site-shell">
        <Nav />
        <Outlet />
        <Footer />
      </div>
      <StickyCta />
      <WhatsAppFloat />
    </>
  );
}
