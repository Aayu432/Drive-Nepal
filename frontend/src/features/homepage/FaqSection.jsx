import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Accordion from "../../components/ui/Accordion";
import { faqs } from "./data";

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="py-section-sm md:py-section-lg">
      <Container width="narrow">
        <SectionHeading
          titleId="faq-title"
          align="center"
          title="Frequently Asked Questions"
          description="Practical answers on booking, payments, and pickup."
          className="mb-gutter-xl"
        />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}
