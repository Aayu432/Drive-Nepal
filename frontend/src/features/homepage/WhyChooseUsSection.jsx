import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import Reveal from "../../components/ui/Reveal";
import { whyChoose } from "./data";

export default function WhyChooseUsSection() {
  return (
    <section aria-labelledby="why-title" className="bg-surface border-y border-border py-section-sm md:py-section-lg">
      <Container>
        <SectionHeading
          titleId="why-title"
          title="Why Choose DriveNP"
          description="One dedicated rental operator focused on clear terms, well-maintained vehicles, and straightforward booking."
          className="max-w-2xl mb-gutter-xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {whyChoose.map((item, index) => (
            <Reveal key={item.id} delay={index * 60} className="h-full">
              <Card variant="elevated">
                <Icon name={item.icon} className="text-headline-md text-accent" />
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="text-body-sm text-on-surface-variant">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
