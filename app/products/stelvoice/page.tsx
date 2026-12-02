import type { Metadata } from "next";
import { stelvoice as sv } from "@/content/stelvoice";
import { siteUrl, schemaIds, breadcrumbSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { FAQ } from "@/components/marketing/shared";
import {
  V2Page,
  PillButton,
  SplitSection,
  NumberedList,
  Panel,
} from "@/components/marketing/v2";
import ProductScreenshot from "@/components/marketing/ProductScreenshot";
import ProductInquiryForm from "@/components/marketing/ProductInquiryForm";
import ProductSignIn from "@/components/marketing/ProductSignIn";
export const metadata: Metadata = {
  title: { absolute: sv.metaTitle },
  description: sv.metaDescription,
  alternates: { canonical: sv.path },
  openGraph: {
    title: sv.metaTitle,
    description: sv.metaDescription,
    url: sv.path,
    type: "website",
    images: [
      {
        url: "/stelvoice/social-preview.webp",
        width: 1200,
        height: 630,
        alt: sv.metaTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: sv.metaTitle,
    description: sv.metaDescription,
    images: ["/stelvoice/social-preview.webp"],
  },
};
export default async function StelVoicePage({
  searchParams,
}: {
  searchParams: Promise<{ request?: string }>;
}) {
  const query = await searchParams;
  const initialRequest =
    query.request === "trial" || query.request === "pricing"
      ? query.request
      : "demo";
  return (
    <V2Page>
      <div className="stelvoice-page v2-product">
        <div className="hv-stage v2-stage">
          <section className="v2-hero v2-product-hero" id="overview">
            <div className="v2-hero-glow" aria-hidden="true" />
            <div className="v2-wrap v2-product-hero-grid">
              <div>
                <p className="v2-tag">{sv.name}</p>
                <h1>{sv.headline}</h1>
                <div className="v2-hero-intro">
                  <p>{sv.description}</p>
                </div>
                <div className="v2-actions">
                  <PillButton href="#demo">{sv.demo}</PillButton>
                  <a className="v2-ghost" href="#features">
                    {sv.explore}
                  </a>
                </div>
                <ProductSignIn />
                <p className="v2-hero-note">{sv.supportLine}</p>
              </div>
              <div className="v2-product-shot">
                <div className="sv-preview-title">
                  {sv.name}
                  <span>{sv.assisted}</span>
                </div>
                <ProductScreenshot screen={sv.heroScreenshot} priority />
              </div>
            </div>
          </section>
          <nav className="v2-subnav v2-wrap" aria-label={sv.name}>
            {sv.nav.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <SplitSection
          eyebrow={sv.eyebrow}
          title={sv.problemTitle}
          intro={<p>{sv.problemDescription}</p>}
          cta={{ href: "#demo", label: sv.demo }}
        >
          <NumberedList
            items={sv.problems.map((item) => ({ title: item.title, body: <p>{item.description}</p> }))}
          />
        </SplitSection>

        <Panel id="features">
          <div className="hv-center-head">
            <h2>{sv.featuresTitle}</h2>
          </div>
          <div className="v2-feature-groups">
            {sv.featureGroups.map((group) => (
              <div key={group.title} className="v2-feature-group">
                <h3>{group.title}</h3>
                <dl>
                  {group.features.map((feature) => (
                    <div key={feature.title}>
                      <dt>{feature.title}</dt>
                      <dd>{feature.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="v2-dark-block v2-claims">
            <div className="v2-claims-intro">
              <div>
                <h2>{sv.claimTitle}</h2>
                <p>{sv.claimDescription}</p>
              </div>
              <div className="v2-claim-example">
                <span className="v2-chip">{sv.exampleLabel}</span>
                <dl>
                  {[
                    [sv.statementLabel, sv.statement],
                    [sv.factLabel, sv.fact],
                    [sv.resultLabel, sv.result],
                    [sv.reviewLabel, sv.review],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <dl className="v2-claim-categories">
              {sv.claimCategories.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
            <p className="v2-dark-note">{sv.claimNote}</p>
          </div>
        </Panel>

        <section className="v2-wrap v2-plain" id="how-it-works">
          <div className="v2-process v2-process--flat">
            <div className="v2-process-head">
              <h2>{sv.howTitle}</h2>
              <p>{sv.qualityNote}</p>
            </div>
            <ol className="v2-process-many">
              {sv.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="v2-num v2-num--light">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Panel>
          <div className="hv-center-head">
            <h2>{sv.screenshotsTitle}</h2>
          </div>
          <div className="sv-gallery">
            {sv.screenshots.map((screen) => (
              <ProductScreenshot key={screen.src} screen={screen} />
            ))}
          </div>
        </Panel>

        <SplitSection id="use-cases" title={sv.useCasesTitle} cta={{ href: "#demo", label: sv.demo }}>
          <NumberedList
            items={sv.audiences.map((item) => ({ title: item.title, body: <p>{item.description}</p> }))}
          />
        </SplitSection>

        <Panel>
          <div className="v2-two-cards">
            <div>
              <h2>{sv.languagesTitle}</h2>
              <p>{sv.languages}</p>
              <h3>{sv.formatsTitle}</h3>
              <p>{sv.formats}</p>
            </div>
            <div>
              <h2>{sv.controlsTitle}</h2>
              <p>{sv.controlsDescription}</p>
              <ul>
                {sv.controls.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="v2-dark-block v2-pricing" id="pricing">
            <div>
              <span className="v2-chip">{sv.name}</span>
              <h2>{sv.pricingTitle}</h2>
              <p>{sv.pricingDescription}</p>
              <p className="v2-dark-note">{sv.pricingNote}</p>
            </div>
            <div className="v2-actions v2-actions--stack">
              <PillButton href={`${sv.path}?request=pricing#demo`}>{sv.pricingCTA}</PillButton>
              <a className="v2-ghost" href={`${sv.path}?request=trial#demo`}>
                {sv.trial}
              </a>
            </div>
          </div>
        </Panel>

        <div className="v2-wrap v2-faq" id="faqs">
          <FAQ title={sv.faqTitle} items={[...sv.faqs]} />
        </div>

        <section className="v2-wrap hv-talk" id="demo">
          <div className="hv-talk-copy">
            <h2>
              <span className="hv-pill hv-pill--solid">{sv.demo}</span>
            </h2>
            <p className="hv-talk-text">{sv.finalTitle}</p>
            <p className="hv-talk-note">{sv.finalDescription}</p>
            <p className="hv-talk-note">{sv.assisted}</p>
          </div>
          <div className="hv-talk-form">
            <ProductInquiryForm key={initialRequest} initialRequest={initialRequest} />
          </div>
        </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: sv.name,
            description: sv.shortDescription,
            url: `${siteUrl}${sv.path}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            image: `${siteUrl}/stelvoice/social-preview.webp`,
            creator: { "@id": schemaIds.organization },
            publisher: { "@id": schemaIds.organization },
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              url: `${siteUrl}${sv.path}?request=pricing`,
              description: "Pricing on request",
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: sv.name, path: sv.path },
        ])}
      />
      </div>
    </V2Page>
  );
}
