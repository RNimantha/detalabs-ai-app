import Link from "next/link";
import { engineeringWork, type EngineeringCase } from "@/content/engineering-work";
import { Section, Container } from "@/components/marketing/shared";

/** The case "image": a diagram of how the system works, drawn from the case's flow steps. */
export function CaseVisual({ item, large = false }: { item: EngineeringCase; large?: boolean }) {
  return (
    <figure
      className={`case-visual case-visual--${item.service}${large ? " case-visual--large" : ""}`}
      aria-label={`${engineeringWork.flowLabel}: ${item.flow.join(", then ")}`}
    >
      <div className="case-visual-grid" aria-hidden="true" />
      <figcaption className="case-visual-label" aria-hidden="true">
        {item.discipline}
      </figcaption>
      <ol className="case-flow" aria-hidden="true">
        {item.flow.map((step, i) => (
          <li key={step} className={i === item.flow.length - 1 ? "is-end" : undefined}>
            <span className="case-flow-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="case-flow-text">{step}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function CaseCard({ item }: { item: EngineeringCase }) {
  return (
    <li className="case-card">
      <CaseVisual item={item} />
      <div className="case-card-body">
        <p className="case-card-meta">
          <span>{item.discipline}</span>
          <span className="case-kind">{item.kind}</span>
        </p>
        <h3>
          <Link href={`/work/${item.slug}`} className="case-card-link">
            {item.title}
          </Link>
        </h3>
        <p>{item.summary}</p>
        <span className="case-card-cta" aria-hidden="true">
          {engineeringWork.readLabel} →
        </span>
      </div>
    </li>
  );
}

/** Engineering case studies. Pass `service` to show only that discipline (service pages). */
export default function EngineeringWork({ service }: { service?: EngineeringCase["service"] }) {
  const cases = service
    ? engineeringWork.cases.filter((c) => c.service === service)
    : engineeringWork.cases;
  if (cases.length === 0) return null;
  return (
    <Section className="eng-section" aria-labelledby="eng-heading" id="engineering">
      <Container>
        <div className="section-heading">
          <p className="eyebrow">{engineeringWork.eyebrow}</p>
          <h2 id="eng-heading">{service ? engineeringWork.serviceTitle : engineeringWork.title}</h2>
          <p>{service ? engineeringWork.serviceDescription : engineeringWork.description}</p>
        </div>
        <ul className="case-grid">
          {cases.map((c) => (
            <CaseCard item={c} key={c.slug} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
