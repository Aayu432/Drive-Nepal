import { Outlet } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import ScrollToTop from "../../components/ScrollToTop";

/**
 * Public-facing shell. Renders the header, the matched route and the footer.
 * Because it is a layout route, the header and footer mount once and stay put
 * while only the `<Outlet />` (the page component) swaps on navigation.
 */
export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <ScrollToTop />
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
