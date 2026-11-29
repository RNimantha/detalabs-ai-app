import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CaseVisual } from "@/components/marketing/EngineeringWork";
import { getEngineeringCase } from "@/content/engineering-work";

export type ProjectCard = {
  tag: string;
  title: string;
  href: string;
  image?: string;
  caseSlug?: string;
};

/** Horizontal row of image cards with a glass caption (homepage, Work, About). */
export function ProjectCards({ items, grid = false }: { items: readonly ProjectCard[]; grid?: boolean }) {
  return (
    <ul className={`hv-projects${grid ? " hv-projects--grid" : ""}`}>
      {items.map((p) => {
        const c = p.caseSlug ? getEngineeringCase(p.caseSlug) : undefined;
        return (
          <li key={p.href} className="hv-project">
            <div className="hv-project-media" aria-hidden="true">
              {p.image ? (
                <Image src={p.image} alt="" fill sizes="(max-width: 760px) 85vw, 420px" />
              ) : c ? (
                <CaseVisual item={c} />
              ) : null}
            </div>
            <span className="hv-tag">{p.tag}</span>
            <div className="hv-project-glass">
              <span className="hv-arrow hv-arrow--dark" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
              <h3>
                <Link href={p.href}>{p.title}</Link>
              </h3>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
