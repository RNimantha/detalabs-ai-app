import Image from "next/image";
import { leadership } from "@/content/leadership";
import { about, work } from "@/content/pages";
import { home } from "@/content/site";
import { pageMetadata, absoluteUrl, schemaIds } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { personSchema } from "@/lib/structured-data";
import { ProjectCards } from "@/components/marketing/ProjectCards";
import {
  PageHero,
  SplitSection,
  NumberedList,
  GlanceTable,
  StatsBand,
  Panel,
  LetsTalk,
  V2Page,
} from "@/components/marketing/v2";

export const metadata = pageMetadata("About", about.description, "/about");

function Dots({ items }: { items: readonly string[] }) {
  return (
    <span className="v2-dots">
      {items.map((it) => (
        <span key={it}>{it}</span>
      ))}
    </span>
  );
}

export default function AboutPage() {
  return (
    <V2Page>
      <div className="hv-stage v2-stage">
        <PageHero
          center
          tag={about.tag}
          title={about.titleLead}
          pill={about.titlePill}
          intro={<p>{about.description}</p>}
        />
        <div className="v2-wrap v2-glance-wrap">
          <h2 className="v2-stage-title">{about.glanceTitle}</h2>
          <GlanceTable
            rows={about.glance.map((r) => ({
              label: r.label,
              value: Array.isArray(r.value) ? <Dots items={r.value} /> : r.value,
            }))}
          />
          <StatsBand stats={home.stats} />
        </div>
      </div>

      <SplitSection
        eyebrow={about.principlesEyebrow}
        title={about.principlesTitle}
        pill={about.principlesPill}
        intro={
          <>
            <p>{about.principlesIntro}</p>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </>
        }
        cta={{ href: "/services", label: "Explore our services" }}
      >
        <NumberedList
          items={about.principles.map((pr) => ({ title: pr.title, chip: pr.chip, body: <p>{pr.text}</p> }))}
        />
      </SplitSection>

      <Panel>
        <div className="hv-center-head">
          <h2 id="leadership-heading">{leadership.title}</h2>
          <p>{leadership.description}</p>
        </div>
        <ul className="v2-team">
          {leadership.members.map((person) => (
            <li key={person.name} className="v2-person">
              <div className="v2-person-photo">
                {person.image && <Image src={person.image} alt={person.name} fill sizes="(max-width: 760px) 90vw, (max-width: 1000px) 45vw, 25vw" />}
              </div>
              <div className="v2-person-body">
                <h3>
                  {person.profile ? (
                    <a href={person.profile} target="_blank" rel="noopener noreferrer">
                      {person.name}
                    </a>
                  ) : person.name}
                </h3>
                <p className="v2-person-role">{person.role}</p>
                <p>{person.bio}</p>
                {(person.linkedin || person.github || person.profile) && (
                  <div className="v2-person-links">
                    {person.linkedin && (
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name}, ${leadership.linkedinLabel}`}
                      >
                        {leadership.linkedinLabel}
                      </a>
                    )}
                    {person.github && (
                      <a
                        href={person.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name}, ${leadership.githubLabel}`}
                      >
                        {leadership.githubLabel}
                      </a>
                    )}
                    {person.profile && person.profile !== person.linkedin && (
                      <a
                        href={person.profile}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name}, ${leadership.profileLabel}`}
                      >
                        {leadership.profileLabel}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="v2-direct-note">{leadership.directNote}</p>

        <div className="hv-row-head v2-products-head">
          <div>
            <h2>{about.productsTitle}</h2>
            <p className="v2-row-intro">{work.productsIntro}</p>
          </div>
        </div>
        <ProjectCards items={work.products} grid />
      </Panel>

      <LetsTalk />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/about"),
          name: "About DetaLabs AI",
          description: about.description,
          about: { "@id": schemaIds.organization },
          mainEntity: leadership.members.map(personSchema),
        }}
      />
    </V2Page>
  );
}
