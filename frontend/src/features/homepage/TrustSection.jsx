import Container from "../../components/ui/Container";
import Icon from "../../components/ui/Icon";
import { trustPoints } from "./data";

export default function TrustSection() {
  return (
    <section
      aria-label="Trust and accountability"
      className="bg-surface-container-low border-y border-border py-section-sm"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
        {trustPoints.map((point) => (
          <div key={point.id} className="flex items-start gap-gutter-md">
            <Icon name={point.icon} className="text-headline-md text-primary" />
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface">{point.title}</h3>
              <p className="text-body-sm text-on-surface-variant">{point.description}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
