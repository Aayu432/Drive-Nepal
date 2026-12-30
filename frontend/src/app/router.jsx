import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layouts/public/PublicLayout";
import BookingLayout from "../layouts/booking/BookingLayout";
import BookingStatusLayout from "../layouts/booking/BookingStatusLayout";
import AccountLayout from "../layouts/account/AccountLayout";
import HomePage from "../pages/HomePage";
import VehiclesPage from "../pages/VehiclesPage";
import VehicleDetailPage from "../pages/VehicleDetailPage";
import BookingReviewPage from "../pages/BookingReviewPage";
import BookingStatusPage from "../pages/BookingStatusPage";
import MyBookingsPage from "../pages/MyBookingsPage";
import ProfilePage from "../pages/ProfilePage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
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
 * The booking flow and the booking status hand-off run under their own focused
 * shells, which drop the public navigation so the step is the only thing on
 * screen. They are registered before the public shell because `vehicles/:slug/book`
 * and `bookings/:ref` must not fall through to the public `*` catch-all.
 *
 * The account area is a pathless layout route, so each of its children keeps a
 * root-level path while sharing the authenticated header and footer.
 */
export const router = createBrowserRouter([
  {
    path: "/vehicles/:slug/book",
    element: <BookingLayout />,
    children: [{ index: true, element: <BookingReviewPage /> }],
  },
  {
    path: "/bookings/:ref",
    element: <BookingStatusLayout />,
    children: [{ index: true, element: <BookingStatusPage /> }],
  },
  {
    element: <AccountLayout />,
    children: [
      { path: "bookings", element: <MyBookingsPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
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
      { path: "register", element: <RegisterPage /> },
      { path: "faq", element: <FaqPage /> },
      { path: "rental-policy", element: <PolicyPage /> },
      { path: "cancellation-policy", element: <PolicyPage /> },
      { path: "privacy-policy", element: <PolicyPage /> },
      { path: "terms", element: <PolicyPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
