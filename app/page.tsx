import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import LatestInsights from "@/components/marketing/LatestInsights";
import ClientLogos from "@/components/marketing/ClientLogos";
import HeroParticles from "@/components/marketing/HeroParticles";
import { LetsTalk } from "@/components/marketing/v2";
import { IndustryPills } from "@/components/marketing/IndustryPills";
import { ProjectCards } from "@/components/marketing/ProjectCards";
import { AutoAdvance } from "@/components/marketing/AutoAdvance";
import { pageMetadata } from "@/lib/seo";
import { site, home, services, testimonials } from "@/content/site";
import { Container, Section, Testimonials } from "@/components/marketing/shared";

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
  const lines = home.headline.split(". ").map((l, i, a) => (i < a.length - 1 ? `${l}.` : l));
  const lastLine = lines.pop();
  return (
    <div className="home-v2">
      {/* Dark stage: hero, client logos and the services panel. */}
      <div className="hv-stage">
        <HeroParticles tone="dark" />
        <div className="hv-stage-glow" aria-hidden="true" />
        <Section className="hv-hero">
          <Container>
            <p className="hv-kicker">{home.heroKicker}</p>
            <h1>
              {lines.map((l) => (
                <span key={l}>{l} </span>
              ))}
              <span className="hv-pill">{lastLine}</span>
            </h1>
            <p className="hv-sub">{home.subhead}</p>
            <Link className="hv-btn" href="/contact">
              {home.heroCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Container>
        </Section>

        <ClientLogos />

        <div className="hv-wrap">
          <ul className="hv-services" aria-label={home.servicesTitle}>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hv-service">
                  <span className="hv-service-title">{s.title}</span>
                  <span className="hv-service-text">{s.intro}</span>
                  <span className="hv-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="hv-ticker" aria-label={home.deliverLabel}>
            <span className="hv-ticker-label">{home.deliverLabel}</span>
            <div className="hv-ticker-viewport">
              <div className="hv-ticker-track">
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                    {home.deliverItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Light panel: industries, stats, delivered work. */}
      <div className="hv-wrap">
        <div className="hv-panel">
          <div className="hv-center-head">
            <h2>{home.industriesTitle}</h2>
            <p>{home.industriesIntro}</p>
          </div>
          <IndustryPills />

          <div className="hv-stats">
            {home.stats.map((st) => (
              <div key={st.label} className="hv-stat">
                <span className="hv-stat-value">{st.value}</span>
                <span className="hv-stat-label">{st.label}</span>
              </div>
            ))}
            <div className="hv-stat-cta">
              <p>{home.statsText}</p>
              <Link className="hv-btn" href="/about">
                {home.statsLink}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hv-row-head">
            <h2>{home.projectsTitle}</h2>
            <Link className="hv-btn hv-btn--dark" href="/work">
              {home.projectsLink}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <AutoAdvance>
            <ProjectCards items={home.projects} />
          </AutoAdvance>

          <Testimonials entries={testimonials} />
        </div>
      </div>

      {/* Statement */}
      <section className="hv-statement">
        <h2>
          {home.statementStart} <span className="hv-pill hv-pill--outline">{home.statementPillA}</span>{" "}
          {home.statementMiddle} <span className="hv-pill hv-pill--solid">{home.statementPillB}</span>{" "}
          {home.statementEnd}
        </h2>
        <Link className="hv-btn" href="/contact">
          {home.statementCta}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      {/* Insights */}
      <div className="hv-wrap hv-insights">
        <Suspense fallback={null}>
          <LatestInsights />
        </Suspense>
      </div>

      <LetsTalk />
    </div>
  );
}
