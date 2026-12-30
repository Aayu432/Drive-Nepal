import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";
import { finalCta } from "./data";

export default function FinalCtaSection() {
  return (
    <section aria-labelledby="cta-title" className="bg-primary-900 text-on-primary py-section-sm md:py-section-lg">
      <Container width="narrow">
        <Reveal className="flex flex-col items-center text-center gap-gutter-lg">
          <h2
            id="cta-title"
            className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-primary text-balance"
          >
            {finalCta.title}
          </h2>
          <Button variant="accent" size="xl" to={finalCta.ctaHref} icon="arrow_forward" iconPosition="right">
            {finalCta.ctaLabel}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
