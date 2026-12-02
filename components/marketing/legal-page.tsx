import type { LegalDocument } from "@/content/pages";
import { Container, Section } from "@/components/marketing/shared";

export function LegalPage({ content }: { content: LegalDocument }) {
  return (
    <Section>
      <Container className="prose-container">
        <h1>{content.title}</h1>
        <p className="page-intro">{content.description}</p>
        <p className="legal-effective-date">Effective date: {content.effectiveDate}</p>
        {content.sections.map((section) => (
          <section key={section.title} className="legal-section">
            <h2>{section.title}</h2>
            {section.blocks.map((block, index) => {
              if (block.type === "paragraph") {
                return <p key={index}>{block.text}</p>;
              }
              if (block.type === "list") {
                return (
                  <ul key={index}>
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                );
              }
              return (
                <div
                  key={index}
                  className="legal-table-scroll"
                  role="region"
                  aria-label={section.title}
                  tabIndex={0}
                >
                  <table className="legal-table">
                    <caption className="sr-only">{section.title}</caption>
                    <thead>
                      <tr>
                        {block.headers.map((header) => <th key={header} scope="col">{header}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </section>
        ))}
      </Container>
    </Section>
  );
}
