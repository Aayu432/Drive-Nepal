import Container from "../components/ui/Container";
import PageHeader from "../components/layout/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import Icon from "../components/ui/Icon";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { aboutContent, trustPoints, howItWorks } from "../features/homepage/data";

/** About page: who DriveNP is, how rentals work and what the operator stands for. */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="One Operator, One Managed Fleet"
        description="DriveNP is a single-operator vehicle rental service in Nepal. Customers rent directly from a fleet that DriveNP owns, inspects and maintains."
      />

      <section aria-labelledby="about-story-title" className="py-section-sm md:py-section-lg">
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
              id="about-story-title"
              className="font-headline text-headline-xl-mobile md:text-headline-lg text-on-surface"
            >
              Built for predictable rentals
            </h2>
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body-lg text-on-surface-variant text-pretty">
                {paragraph}
              </p>
            ))}
            <div className="pt-gutter-sm">
              <Button to="/vehicles" variant="secondary" size="lg">
                Browse the Fleet
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="about-values-title" className="bg-surface border-y border-border py-section-sm md:py-section-lg">
        <Container>
          <SectionHeading
            titleId="about-values-title"
            title="What the operator guarantees"
            description="Commitments that come from running a single managed fleet rather than a marketplace."
            className="max-w-2xl mb-gutter-xl"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {trustPoints.map((point, index) => (
              <Reveal key={point.id} delay={index * 70} className="h-full">
                <Card variant="elevated" className="h-full p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                    <Icon name={point.icon} className="text-headline-md" />
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">{point.title}</h3>
                  <p className="text-body-sm text-on-surface-variant">{point.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="about-process-title" className="py-section-sm md:py-section-lg">
        <Container>
          <SectionHeading
            titleId="about-process-title"
            title="How a rental moves through DriveNP"
            description="Four clear steps from search to pickup."
            className="max-w-2xl mb-gutter-xl"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {howItWorks.map((step, index) => (
              <Reveal as="li" key={step.id} delay={index * 60} className="h-full">
                <Card variant="elevated" className="h-full p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="text-label-sm text-accent">{step.step}</span>
                  <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
                  <p className="text-body-sm text-on-surface-variant">{step.description}</p>
                </Card>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
