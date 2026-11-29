import { work } from "@/content/pages";
import { home } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import PropertyFilms from "@/components/marketing/PropertyFilms";
import EngineeringWork from "@/components/marketing/EngineeringWork";
import { ProjectCards } from "@/components/marketing/ProjectCards";
import { PageHero, Panel, LetsTalk, V2Page } from "@/components/marketing/v2";

export const metadata = pageMetadata("Work", work.description, "/work");

export default function WorkPage() {
  return (
    <V2Page>
      <div className="hv-stage v2-stage">
        <PageHero
          tag={work.tag}
          title={work.titleLead}
          pill={work.titlePill}
          intro={<p>{work.description}</p>}
          cta={{ href: "#engineering", label: "See the case studies" }}
        />
        <div className="v2-wrap v2-stage-row">
          <h2 className="v2-stage-title">{work.featuredTitle}</h2>
          <ProjectCards items={home.projects} />
        </div>
      </div>

      <Panel className="v2-overlap">
        <div className="hv-row-head">
          <div>
            <h2>{work.productsTitle}</h2>
            <p className="v2-row-intro">{work.productsIntro}</p>
          </div>
        </div>
        <ProjectCards items={work.products} grid />
      </Panel>

      <div className="v2-wrap v2-cases">
        <EngineeringWork />
      </div>

      <div className="v2-wrap v2-films">
        <PropertyFilms />
      </div>

      <LetsTalk />
    </V2Page>
  );
}
