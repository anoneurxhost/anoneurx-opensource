import { Outlet, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";

const PublicLayout = () => {
  const { pathname } = useLocation();
  // Project pages have their own header and footer.
  const bare = /^\/opensource\/(blackwall|authenticator|lynx)(\/|$)/.test(pathname);

  return (
    <div className="relative min-h-screen">
      <div className="relative z-10 flex min-h-screen flex-col">
        <RouteSEO />
        {!bare && <Navigation />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!bare && <Footer />}
      </div>
    </div>
  );
};

export default PublicLayout;
