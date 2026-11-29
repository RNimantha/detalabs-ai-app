import Link from "next/link";
import { notFound } from "next/navigation";
import { engineeringWork, getEngineeringCase } from "@/content/engineering-work";
import { services } from "@/content/site";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { CaseVisual, CaseCard } from "@/components/marketing/EngineeringWork";
import { PageHero, Panel, LetsTalk, V2Page } from "@/components/marketing/v2";

export function generateStaticParams() {
  return engineeringWork.cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getEngineeringCase(slug);
  return item ? pageMetadata(item.title, item.summary, `/work/${item.slug}`) : {};
}

export default async function EngineeringCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getEngineeringCase(slug);
  if (!item) notFound();
  const service = services.find((s) => s.slug === item.service);
  const related = engineeringWork.cases
    .filter((c) => c.service === item.service && c.slug !== item.slug)
    .slice(0, 2);

  return (
    <V2Page>
      <div className="hv-stage v2-stage">
        <PageHero
          tag={`${item.discipline} · ${item.kind}`}
          title={item.title}
          intro={<p>{item.summary}</p>}
          back={{ href: "/work#engineering", label: engineeringWork.backLabel }}
        >
          <CaseVisual item={item} large />
        </PageHero>
      </div>

      <Panel className="v2-overlap">
        <div className="case-body">
          <div className="case-main">
            <h2>{engineeringWork.challengeLabel}</h2>
            <p>{item.challenge}</p>

            <h2>{engineeringWork.approachLabel}</h2>
            <ol className="case-steps">
              {item.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>

            <h2>{engineeringWork.builtLabel}</h2>
            <ul className="case-built">
              {item.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            {item.facts && (
              <dl className="case-facts">
                {item.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="case-for-you">
              <h2>{engineeringWork.forYouLabel}</h2>
              <p>{item.forYou}</p>
              {service && (
                <Link className="text-link" href={`/services/${service.slug}`}>
                  {service.title}
                </Link>
              )}
            </div>
          </div>

          <aside className="case-aside">
            <h2>{engineeringWork.stackLabel}</h2>
            <ul className="case-stack">
              {item.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="case-kind-note">{engineeringWork.kindNote[item.kind]}</p>
          </aside>
        </div>
      </Panel>

      {related.length > 0 && (
        <div className="v2-wrap v2-related">
          <ul className="case-grid case-grid--two">
              {related.map((c) => (
                <CaseCard item={c} key={c.slug} />
              ))}
          </ul>
        </div>
      )}

      <LetsTalk />
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: item.title, path: `/work/${item.slug}` },
          ]),
        ]}
      />
    </V2Page>
  );
}
