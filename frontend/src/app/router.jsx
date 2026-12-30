import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layouts/public/PublicLayout";
import BookingLayout from "../layouts/booking/BookingLayout";
import HomePage from "../pages/HomePage";
import VehiclesPage from "../pages/VehiclesPage";
import VehicleDetailPage from "../pages/VehicleDetailPage";
import BookingReviewPage from "../pages/BookingReviewPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import LoginPage from "../pages/LoginPage";
import FaqPage from "../pages/FaqPage";
import PolicyPage from "../pages/PolicyPage";
import NotFoundPage from "../pages/NotFoundPage";

/**
 * Application route table.
 *
 * `PublicLayout` is a layout route: the header, footer and scroll handling are
 * mounted once and stay mounted, so navigating between pages only swaps the
 * matched page component inside its `<Outlet />` — no full document reload.
 *
 * The booking flow runs under `BookingLayout` instead, which drops the public
 * navigation so a booking step is the only thing on screen. It is registered
 * before the public shell because `vehicles/:slug/book` must not match the
 * public `vehicles/:slug` route.
 */
export const router = createBrowserRouter([
  {
    path: "/vehicles/:slug/book",
    element: <BookingLayout title="Booking Review" />,
    children: [{ index: true, element: <BookingReviewPage /> }],
  },
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "vehicles", element: <VehiclesPage /> },
      { path: "vehicles/:slug", element: <VehicleDetailPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "faq", element: <FaqPage /> },
      { path: "rental-policy", element: <PolicyPage /> },
      { path: "cancellation-policy", element: <PolicyPage /> },
      { path: "privacy-policy", element: <PolicyPage /> },
      { path: "terms", element: <PolicyPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
