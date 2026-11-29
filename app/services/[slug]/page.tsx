import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import PropertyFilms from "@/components/marketing/PropertyFilms";
import EngineeringWork from "@/components/marketing/EngineeringWork";
import { services, home } from "@/content/site";
import { serviceDetails, pageLabels } from "@/content/pages";
import { engineeringWork, type EngineeringCase } from "@/content/engineering-work";
import { pageMetadata, breadcrumbSchema, absoluteUrl, schemaIds } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { FAQ } from "@/components/marketing/shared";
import {
  PageHero,
  SplitSection,
  NumberedList,
  Panel,
  PillLinks,
  PillButton,
  LetsTalk,
  V2Page,
} from "@/components/marketing/v2";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return service
    ? pageMetadata(service.title, serviceDetails[service.slug].description, `/services/${service.slug}`)
    : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const details = serviceDetails[service.slug];
  const hasCases = engineeringWork.cases.some((c) => c.service === service.slug);

  return (
    <V2Page>
      <div className="hv-stage v2-stage">
        <PageHero
          tag={service.title}
          title={service.intro}
          intro={<p>{details.description}</p>}
          cta={{ href: "/contact", label: pageLabels.talkCta }}
          back={{ href: "/services", label: pageLabels.servicesTag }}
        />
      </div>

      <SplitSection
        title={pageLabels.problems}
        intro={<p>{pageLabels.problemsIntro}</p>}
        cta={{ href: "/contact", label: pageLabels.talkCta }}
      >
        <NumberedList items={details.problems.map((p) => ({ title: p }))} />
      </SplitSection>

      <Panel>
        <div className="hv-center-head">
          <h2>{pageLabels.capabilities}</h2>
          <p>{pageLabels.capabilitiesIntro}</p>
        </div>
        <PillLinks
          items={service.capabilities.map((c) => ({ label: c, icon: <CheckCircle2 size={18} /> }))}
        />
        <div className="v2-process">
          <div className="v2-process-head">
            <h2>{pageLabels.processTitle}</h2>
            <p>{pageLabels.processIntro}</p>
          </div>
          <ol>
            {details.process.map((step, i) => (
              <li key={step}>
                <span className="v2-num v2-num--light">{String(i + 1).padStart(2, "0")}</span>
                <h3>{home.steps[i === 2 ? 2 : i].title}</h3>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </Panel>

      {service.slug === "ai-marketing" && (
        <div className="v2-wrap v2-films">
          <PropertyFilms featured />
          <div className="v2-inline-cta">
            <p>
              Walkthroughs from floor plans, films from listing photos, 3D-controlled visuals and vertical
              social reels.
            </p>
            <PillButton href="/real-estate" dark>
              Explore property films and real estate AI
            </PillButton>
          </div>
        </div>
      )}

      {hasCases && (
        <div className="v2-wrap v2-cases">
          <EngineeringWork service={service.slug as EngineeringCase["service"]} />
        </div>
      )}

      <div className="v2-wrap v2-faq">
        <FAQ title={pageLabels.faq} items={details.faqs} />
      </div>

      <LetsTalk />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            serviceType: service.title,
            description: details.description,
            url: absoluteUrl(`/services/${service.slug}`),
            provider: { "@id": schemaIds.organization },
            areaServed: "Worldwide",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${service.title} capabilities`,
              itemListElement: service.capabilities.map((capability) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: capability },
              })),
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
    </V2Page>
  );
}
