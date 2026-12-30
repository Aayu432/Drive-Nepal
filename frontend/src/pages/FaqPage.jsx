import Container from "../components/ui/Container";
import PageHeader from "../components/layout/PageHeader";
import Accordion from "../components/ui/Accordion";
import Button from "../components/ui/Button";
import { faqs } from "../features/homepage/data";

/** FAQ route. Renders the shared FAQ content in a focused, readable column. */
export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Answers to the most common questions about booking, availability, payment and pickup with DriveNP."
      />

      <section aria-label="Frequently asked questions" className="py-section-sm md:py-section-lg">
        <Container width="narrow">
          <Accordion items={faqs} />

          <div className="mt-gutter-xl bg-surface-container-low border border-border rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="text-body-md text-on-surface-variant">
              Still need help? The DriveNP team answers booking enquiries directly.
            </p>
            <Button to="/contact" icon="mail" className="shrink-0">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
