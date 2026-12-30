import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";
import { heroContent } from "./data";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative bg-primary-950 text-on-primary overflow-hidden"
    >
      <Container className="py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
        <Reveal className="lg:col-span-6 flex flex-col gap-gutter-lg z-10">
          <h1
            id="hero-title"
            className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance"
          >
            {heroContent.title}
          </h1>
          <p className="text-body-lg text-primary-container max-w-[60ch] text-pretty">
            {heroContent.description}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md pt-gutter-sm">
            <Button
              variant="accent"
              size="lg"
              icon="search"
              to="/vehicles"
              className="w-full sm:w-auto"
            >
              Find Your Vehicle
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon="play_circle"
              to="/#how-it-works"
              className="w-full sm:w-auto"
            >
              See How It Works
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6">
          <div className="rounded-lg overflow-hidden border border-primary-700">
            <img
              src={heroContent.image.src}
              alt={heroContent.image.alt}
              width="1200"
              height="750"
              fetchPriority="high"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
