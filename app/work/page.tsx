import { work } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import PropertyFilms from "@/components/marketing/PropertyFilms";
import { Section, Container, CTABand, Action } from "@/components/marketing/shared";
export const metadata = pageMetadata("Work", work.description, "/work");
export default function WorkPage() {
  return <>
    <Section className="page-hero"><Container>
      <p className="eyebrow">{work.eyebrow}</p><h1>{work.title}</h1>
      <p className="page-intro">{work.description}</p>
      <Action href="#property-films">Watch our property films</Action>
    </Container></Section>
    <PropertyFilms />
    <Section className="process-section"><Container>
      <div className="section-heading"><p className="eyebrow">PRODUCT ENGINEERING</p>
        <h2>Meet StelVoice.</h2><p>Our call intelligence product brings script scoring, sentiment analysis and coaching into one place. Explore the product and see it in action.</p>
      </div><Action href="/products/stelvoice">Explore StelVoice</Action>
    </Container></Section>
    <CTABand />
  </>;
}
