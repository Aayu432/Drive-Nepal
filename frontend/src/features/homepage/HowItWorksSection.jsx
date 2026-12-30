import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";
import { howItWorks, howItWorksCta } from "./data";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="py-section-sm md:py-section-lg">
      <Container>
        <SectionHeading
          titleId="how-title"
          title="How It Works"
          description="From availability check to pickup in four clear steps."
          className="max-w-2xl mb-gutter-xl"
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {howItWorks.map((step, index) => (
            <Reveal key={step.id} as="li" delay={index * 60} className="h-full list-none">
              <Card className="p-gutter-lg flex flex-col gap-gutter-sm h-full">
                <span className="text-label-sm text-accent tabular-nums">{step.step}</span>
                <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
                <p className="text-body-sm text-on-surface-variant">{step.description}</p>
              </Card>
            </Reveal>
          ))}
        </ol>

        <div className="mt-gutter-xl flex flex-col sm:flex-row sm:items-center sm:justify-center gap-gutter-md">
          <Button
            variant="accent"
            size="lg"
            icon="event_available"
            to={howItWorksCta.primaryHref}
            className="w-full sm:w-auto"
          >
            {howItWorksCta.primaryLabel}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            icon="help"
            to={howItWorksCta.secondaryHref}
            className="w-full sm:w-auto"
          >
            {howItWorksCta.secondaryLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
