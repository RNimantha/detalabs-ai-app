import PropertyFilms from "@/components/marketing/PropertyFilms";
import { notFound } from "next/navigation";
import { services, site, home } from "@/content/site";
import { serviceDetails, pageLabels } from "@/content/pages";
import { pageMetadata, breadcrumbSchema, absoluteUrl, schemaIds } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import {
  Section,
  Container,
  Action,
  Card,
  CTABand,
  FAQ,
} from "@/components/marketing/shared";
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return service
    ? pageMetadata(
        service.title,
        serviceDetails[service.slug].description,
        `/services/${service.slug}`,
      )
    : {};
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const details = serviceDetails[service.slug];
  return (
    <>
      <Section className="page-hero">
        <Container>
          <p className="eyebrow">{pageLabels.serviceEyebrow}</p>
          <h1>{service.title}</h1>
          <p className="page-intro">{details.description}</p>
          <Action href="/contact">{site.consultation}</Action>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2>{pageLabels.problems}</h2>
          <div className="three-grid">
            {details.problems.map((problem) => (
              <Card className="p-8" key={problem}>
                <p>{problem}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="process-section">
        <Container>
          <h2>{pageLabels.capabilities}</h2>
          <ul className="capabilities-list">
            {service.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2>{pageLabels.process}</h2>
          <ol className="three-grid process-list">
            {details.process.map((step, i) => (
              <li key={step}>
                <h3>{home.steps[i === 2 ? 2 : i].title}</h3>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      {service.slug === "ai-marketing" && <>
        <PropertyFilms featured />
        <Section className="process-section"><Container>
          <div className="section-heading"><p className="eyebrow">REAL ESTATE PRODUCTION</p>
            <h2>Give buyers a clearer picture of the property.</h2>
            <p>Walkthroughs from floor plans, films from listing photos, 3D-controlled visuals and vertical social reels. Start with your existing material and agree the formats your campaign needs.</p>
          </div><Action href="/real-estate">Explore property films and real estate AI</Action>
        </Container></Section>
      </>}
      <FAQ title={pageLabels.faq} items={details.faqs} />
      <CTABand />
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
    </>
  );
}
