import { Link } from "react-router-dom";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import Reveal from "../../components/ui/Reveal";
import { useCases } from "./data";

export default function UseCasesSection() {
  return (
    <section
      aria-labelledby="usecases-title"
      className="bg-surface border-y border-border py-section-sm md:py-section-lg"
    >
      <Container>
        <SectionHeading
          titleId="usecases-title"
          title="Built for Every Journey Across Nepal"
          description="Select a vehicle matched to your route, passengers, and luggage."
          className="max-w-2xl mb-gutter-xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {useCases.map((useCase, index) => (
            <Reveal key={useCase.id} delay={index * 60} className="h-full">
              <Card as={Link} variant="interactive" to={useCase.href} className="h-full">
                <img
                  src={useCase.image.src}
                  alt={useCase.image.alt}
                  width="480"
                  height="360"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover border-b border-border bg-surface-container"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-on-surface">{useCase.title}</h3>
                  <p className="text-body-sm text-on-surface-variant">{useCase.description}</p>
                  <span className="inline-flex items-center gap-gutter-xs text-label-lg text-accent mt-gutter-xs">
                    {useCase.cta}
                    <Icon
                      name="arrow_forward"
                      className="text-body-lg transition-transform duration-150 ease-state-change group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
