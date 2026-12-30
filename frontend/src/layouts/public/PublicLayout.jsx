import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

/**
 * Public-facing shell: sticky header, page content and the site footer.
 * @param {object} props
 * @param {React.ReactNode} props.children Page content rendered inside `<main>`.
 * @param {string} [props.activeHref] Marks the current page in the navigation.
 */
export default function PublicLayout({ children, activeHref = "/" }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Header activeHref={activeHref} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
