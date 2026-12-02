import { legal } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/marketing/legal-page";
const content = legal.terms;
export const metadata = pageMetadata(content.title, content.description, "/terms");
export default function TermsPage() {
  return <LegalPage content={content} />;
}
