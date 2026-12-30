import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";
import { aboutContent } from "./data";

export default function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="py-section-sm md:py-section-lg">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
        <Reveal className="lg:col-span-6">
          <div className="rounded-lg overflow-hidden border border-border">
            <img
              src={aboutContent.image.src}
              alt={aboutContent.image.alt}
              width="1200"
              height="750"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover bg-surface-container"
            />
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 flex flex-col gap-gutter-md">
          <h2
            id="about-title"
            className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface"
          >
            {aboutContent.title}
          </h2>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            {aboutContent.paragraphs[0]}
          </p>
          <p className="text-body-md text-on-surface-variant text-pretty">
            {aboutContent.paragraphs[1]}
          </p>
          <div className="pt-gutter-sm">
            <Button variant="secondary" size="lg" href={aboutContent.ctaHref}>
              {aboutContent.ctaLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
