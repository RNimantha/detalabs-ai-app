import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { propertyFilms } from "@/content/property-films";
import { PropertyFilmCard } from "@/components/marketing/PropertyFilms";
import { Section, Container, Action, FAQ } from "@/components/marketing/shared";

export const metadata = pageMetadata(
  "Real Estate AI & Property Films",
  "Property films from floor plans, listing photos and 3D models, alongside StelVoice call intelligence for real estate teams.",
  "/real-estate",
);

export default function RealEstatePage() {
  return (
    <>
      <Section className="real-estate-hero">
        <Container>
          <div className="real-estate-intro">
            <p className="eyebrow">REAL ESTATE · SYSTEMS & VISUALS</p>
            <h1>Help buyers see the space.<br /><em>Help your team hear the opportunity.</em></h1>
            <p>Property films that bring a listing to life, and call intelligence that helps your team learn from every conversation.</p>
            <div className="hero-actions">
              <Action href="/contact">Discuss your property project</Action>
              <Action href="#films" secondary>Watch the films</Action>
            </div>
          </div>
          <PropertyFilmCard film={propertyFilms[0]} />
        </Container>
      </Section>
      <Section id="films">
        <Container>
          <div className="section-heading">
            <p className="eyebrow">PROPERTY PRODUCTION</p>
            <h2>A clearer picture, before the viewing.</h2>
            <p>Start with the material you have. We shape the production around your plans, photos or 3D model.</p>
          </div>
          <div className="film-grid">
            {propertyFilms.slice(1, 3).map(film => <PropertyFilmCard film={film} key={film.id} />)}
          </div>
        </Container>
      </Section>
      <Section className="process-section">
        <Container>
          <div className="section-heading">
            <p className="eyebrow">THE MODEL BEHIND THE FILM</p>
            <h2>3D guides the scene. AI adds the finish.</h2>
            <p>We plan geometry and camera movement in 3D, then use AI to develop materials and light. Review the model and the resulting film side by side.</p>
          </div>
          <div className="film-grid model-comparison">
            <figure className="film-card">
              <div className="model-image"><Image src="/property-films/sketchup_model.png" alt="Source SketchUp model of the house shown in the adjacent film" width={1280} height={720} sizes="(max-width: 700px) 100vw, 50vw" /></div>
              <figcaption><p className="eyebrow">SOURCE MODEL</p><h3>The structure comes first.</h3><p>The model establishes the building and the planned camera view.</p></figcaption>
            </figure>
            <PropertyFilmCard film={propertyFilms[3]} />
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="section-heading"><p className="eyebrow">BEFORE COMPLETION</p><h2>Show the possibility while the site is still taking shape.</h2><p>Construction footage can become content that helps buyers picture a finished interior. Generated spaces are presented as visualisations.</p></div>
          <div className="construction-example"><PropertyFilmCard film={propertyFilms[4]} /></div>
        </Container>
      </Section>
      <Section className="process-section">
        <Container>
          <div className="section-heading"><p className="eyebrow">SOCIAL CONTENT</p><h2>Built for the vertical feed.</h2><p>Exterior and presenter-led examples for social campaigns and WhatsApp sharing.</p></div>
          <div className="film-grid reel-grid">{propertyFilms.slice(5).map(film => <PropertyFilmCard film={film} key={film.id} />)}</div>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="section-heading"><p className="eyebrow">LEAD & CALL INTELLIGENCE</p><h2>The conversation matters as much as the content.</h2></div>
          <div className="three-grid">
            <article className="marketing-card property-service"><p className="eyebrow">STELVOICE</p><h3>Learn from your sales calls.</h3><p>Review script adherence, customer sentiment and coaching points, with views for agents and managers.</p><Link className="text-link" href="/products/stelvoice">Explore StelVoice</Link></article>
            <article className="marketing-card property-service"><p className="eyebrow">VOICE AUTOMATION · IN DEVELOPMENT</p><h3>Plan for after-hours inquiries.</h3><p>Discuss an AI assistant for answering questions, capturing buyer requirements and handing conversations to your team. Availability and integrations are confirmed during scoping.</p><Link className="text-link" href="/contact">Discuss voice automation</Link></article>
            <article className="marketing-card property-service"><p className="eyebrow">WHATSAPP · IN DEVELOPMENT</p><h3>Keep the context with the lead.</h3><p>Scope listing replies, buyer qualification and handover to an agent. Channel setup and supported workflows are agreed for each project.</p><Link className="text-link" href="/contact">Discuss WhatsApp automation</Link></article>
          </div>
        </Container>
      </Section>
      <Section className="process-section">
        <Container>
          <div className="section-heading"><p className="eyebrow">WORKING TOGETHER</p><h2>Start with one property.</h2></div>
          <ol className="three-grid process-list">
            <li><h3>Share your starting point.</h3><p>Tell us about the listing and the plans, photos, model or site footage you have.</p></li>
            <li><h3>Agree the production.</h3><p>We confirm the shots, formats, review stages, budget and delivery schedule.</p></li>
            <li><h3>Review and deliver.</h3><p>Review the visuals against the source material, then receive the agreed assets for your channels.</p></li>
          </ol>
        </Container>
      </Section>
      <FAQ title="Before you send a listing" items={[
        { question: "Do we need a finished property?", answer: "No. We can scope production from floor plans or a 3D model. Existing properties can also be presented using listing photos or site footage." },
        { question: "Is a film the same as an interactive tour?", answer: "The examples on this page are videos. A walkable browser tour or a scroll-driven property website is a separate deliverable that we can scope with you." },
        { question: "How long does production take?", answer: "Timing depends on the source material, number of shots and review requirements. We confirm the schedule and price before starting." },
      ]} />
      <Section className="cta-band"><Container><div><h2>What could your next listing look like?</h2><p>Tell us what you have and where the content needs to go.</p></div><Action href="/contact">Discuss your listing</Action></Container></Section>
    </>
  );
}
