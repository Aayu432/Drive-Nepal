import { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import ScrollToTop from "../../components/ScrollToTop";

/**
 * The assistant is code-split: its chunk (and the mock/API layer it pulls in)
 * only loads on the public site, and the AI service is not touched until a
 * message is actually sent.
 */
const ChatbotWidget = lazy(() => import("../../components/chatbot/ChatbotWidget"));

/**
 * Public-facing shell. Renders the header, the matched route and the footer.
 * Because it is a layout route, the header and footer mount once and stay put
 * while only the `<Outlet />` (the page component) swaps on navigation — which
 * also keeps the assistant, and its conversation, alive across pages.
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
      <Suspense fallback={null}>
        <ChatbotWidget />
      </Suspense>
    </div>
  );
}
