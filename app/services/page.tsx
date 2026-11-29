import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, home } from "@/content/site";
import { pageLabels } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { IndustryPills } from "@/components/marketing/IndustryPills";
import { PageHero, Panel, LetsTalk, V2Page, StatsBand, PillButton } from "@/components/marketing/v2";

export const metadata = pageMetadata("Services", pageLabels.servicesDescription, "/services");

export default function ServicesPage() {
  return (
    <V2Page>
      <div className="hv-stage v2-stage">
        <PageHero
          tag={pageLabels.servicesTag}
          title={pageLabels.servicesTitleLead}
          pill={pageLabels.servicesTitlePill}
          intro={<p>{pageLabels.servicesDescription}</p>}
          cta={{ href: "/contact", label: pageLabels.talkCta }}
        />
        <div className="v2-wrap">
          <ul className="hv-services" aria-label={pageLabels.servicesTag}>
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hv-service hv-service--numbered">
                  <span className="hv-service-title">
                    <span className="v2-num v2-num--light">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </span>
                  <span className="hv-service-text">
                    {s.intro}
                    <span className="hv-service-caps">{s.capabilities.join(" · ")}</span>
                  </span>
                  <span className="hv-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Panel className="v2-overlap">
        <div className="hv-center-head">
          <h2>{home.industriesTitle}</h2>
          <p>{home.industriesIntro}</p>
        </div>
        <IndustryPills />
        <StatsBand
          stats={home.stats}
          aside={
            <>
              <p>{home.statsText}</p>
              <PillButton href="/about">{home.statsLink}</PillButton>
            </>
          }
        />
      </Panel>

      <LetsTalk />
    </V2Page>
  );
}
