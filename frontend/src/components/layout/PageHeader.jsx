import Container from "../ui/Container";

/**
 * Shared page banner for inner routes. Gives every non-home page a consistent
 * navy masthead with an eyebrow, title and optional supporting copy.
 * @param {object} props
 * @param {string} [props.eyebrow] Short label rendered above the title.
 * @param {string} props.title Page heading.
 * @param {string} [props.description] Supporting sentence under the heading.
 */
export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-primary-950 text-on-primary">
      <Container className="py-section-sm md:py-section-lg">
        <div className="max-w-3xl flex flex-col gap-gutter-sm">
          {eyebrow && (
            <span className="text-label-sm uppercase tracking-wider text-accent-container">
              {eyebrow}
            </span>
          )}
          <h1 className="font-headline text-headline-xl-mobile md:text-headline-xl">{title}</h1>
          {description && (
            <p className="text-body-lg text-primary-container">{description}</p>
          )}
        </div>
      </Container>
    </section>
  );
}
