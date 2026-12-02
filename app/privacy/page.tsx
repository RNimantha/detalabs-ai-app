import { legal } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/marketing/legal-page";
const content = legal.privacy;
export const metadata = pageMetadata(content.title, content.description, "/privacy");
export default function PrivacyPage() {
  return <LegalPage content={content} />;
}
