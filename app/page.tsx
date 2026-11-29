import type { Metadata } from "next";
import Link from "next/link";
import PropertyFilms from "@/components/marketing/PropertyFilms";
import ServiceGrid from "@/components/marketing/ServiceGrid";
import LatestInsights from "@/components/marketing/LatestInsights";
import ClientLogos from "@/components/marketing/ClientLogos";
import HeroParticles from "@/components/marketing/HeroParticles";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { Globe2, MapPin } from "lucide-react";
import {
  site,
  home,
  services,
  testimonials,
} from "@/content/site";
import {
  Container,
  Section,
  Action,
  CTABand,
  Testimonials,
} from "@/components/marketing/shared";
// Rendered per request so newly published blog posts appear on the homepage straight away.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  ...pageMetadata("Home", site.description, "/"),
  title: { absolute: "DetaLabs AI | AI Engineering, Marketing & Web Development" },
  openGraph: {
    ...pageMetadata("Home", site.description, "/").openGraph,
    title: "DetaLabs AI | Build it. Ship it. Grow it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DetaLabs AI | Build it. Ship it. Grow it.",
    description: site.description,
    images: ["/og-image.png"],
  },
};
export default function Home() {
  return (
    <>
      <Section className="hero">
        <HeroParticles />
        <div className="hero-fade" aria-hidden="true" />
        <Container>
          <div className="hero-copy">
            <p className="hero-location">
              <span>
                <MapPin size={15} aria-hidden="true" />
                {home.basedIn}
              </span>
              <span className="hero-location-dot" aria-hidden="true" />
              <span>
                <Globe2 size={15} aria-hidden="true" />
                {home.servingWorld}
              </span>
            </p>
            <p className="eyebrow">{home.eyebrow}</p>
            <h1>
              {home.headline.split(". ").map((line, i) => (
                <span key={line} className={i === 2 ? "hero-emphasis" : ""}>
                  {line}
                  {i < 2 ? "." : ""}
                </span>
              ))}
            </h1>
            <p className="hero-description">{home.subhead}</p>
            <div className="hero-actions">
              <Action href="/contact">{site.consultation}</Action>
              <Action href="/products/stelvoice" secondary>
                {site.exploreProduct}
              </Action>
            </div>
            <p className="hero-note">{home.heroNote}</p>
          </div>
        </Container>
      </Section>
      <ClientLogos />
      <Section className="product-band">
        <Container>
          <div className="product-copy">
            <p className="eyebrow">{home.productEyebrow}</p>
            <h2>{home.productTitle}</h2>
            <p>{home.productDescription}</p>
            <ul>
              {home.productBenefits.map((benefit, i) => (
                <li key={i}>{benefit}</li>
              ))}
            </ul>
            <Action href="/products/stelvoice">{home.productLink}</Action>
          </div>
          <figure className="home-product-preview">
            <video
              controls
              playsInline
              preload="none"
              poster={home.productVideoPoster}
              aria-label={home.productVideoLabel}
            >
              <source src={home.productVideoSrc} type="video/mp4" />
              <a href={home.productVideoSrc}>{home.productVideoFallback}</a>
            </video>
            <figcaption>{home.productVideoLabel}</figcaption>
          </figure>
        </Container>
      </Section>
      <PropertyFilms featured />
      <Section className="re-case-band">
        <Container>
          <div className="re-case-copy">
            <p className="eyebrow">{home.realEstateEyebrow}</p>
            <h2>{home.realEstateTitle}</h2>
            <p>{home.realEstateIntro}</p>
            <div className="re-case-actions">
              <Action href="/real-estate#case-study">{home.realEstateCaseLink}</Action>
              <Link className="re-case-link" href="/real-estate">
                {home.realEstateLink}
              </Link>
            </div>
          </div>
          <Link className="re-case-stat" href="/real-estate#case-study">
            <span className="re-case-number">{home.realEstateStat}</span>
            <span className="re-case-label">{home.realEstateStatLabel}</span>
            <span className="re-case-note">{home.realEstateStatNote}</span>
          </Link>
        </Container>
      </Section>
      <Section className="services-section">
        <Container>
          <div className="services-head">
            <div>
              <p className="eyebrow">{home.servicesEyebrow}</p>
              <h2>{home.servicesTitle}</h2>
            </div>
            <div className="services-head-side">
              <p>{home.servicesIntro}</p>
              <Link className="text-link" href="/contact">
                {home.servicesUnsure}
              </Link>
            </div>
          </div>
          <ServiceGrid services={services} />
        </Container>
      </Section>
      <Section className="process-section">
        <Container>
          <div className="section-heading">
            <p className="eyebrow">{home.processEyebrow}</p>
            <h2>{home.processTitle}</h2>
          </div>
          <ol className="process-grid">
            {home.steps.map((step) => (
              <li key={step.title}>
                <div className="process-dot" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <Suspense fallback={null}>
        <LatestInsights />
      </Suspense>
      <Testimonials entries={testimonials} />
      <CTABand />
    </>
  );
}
