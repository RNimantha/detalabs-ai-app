import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { site, home } from "@/content/site";
import ContactForm from "@/components/marketing/ContactForm";

/** Gold pill button used across the redesigned pages. */
export function PillButton({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <Link className={`hv-btn${dark ? " hv-btn--dark" : ""}`} href={href}>
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

/** Dark page hero: outlined tag, large title with an optional pill-highlighted phrase. */
export function PageHero({
  tag,
  title,
  pill,
  intro,
  cta,
  center = false,
  back,
  children,
}: {
  tag: string;
  title: string;
  pill?: string;
  intro?: ReactNode;
  cta?: { href: string; label: string };
  center?: boolean;
  back?: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <section className={`v2-hero${center ? " v2-hero--center" : ""}`}>
      <div className="v2-hero-glow" aria-hidden="true" />
      <div className="v2-wrap">
        {back && (
          <Link className="v2-back" href={back.href}>
            ← {back.label}
          </Link>
        )}
        <p className="v2-tag">{tag}</p>
        <h1>
          {title}
          {pill && (
            <>
              {" "}
              <span className="hv-pill v2-hero-pill">{pill}</span>
            </>
          )}
        </h1>
        {intro && <div className="v2-hero-intro">{intro}</div>}
        {cta && <PillButton href={cta.href}>{cta.label}</PillButton>}
        {children}
      </div>
    </section>
  );
}

/** Left: sticky heading and copy. Right: a rounded panel. */
export function SplitSection({
  eyebrow,
  title,
  pill,
  intro,
  cta,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  pill?: string;
  intro?: ReactNode;
  cta?: { href: string; label: string };
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="v2-split v2-wrap" id={id}>
      <div className="v2-split-side">
        {eyebrow && <p className="v2-eyebrow">{eyebrow}</p>}
        <h2>
          {title}
          {pill && (
            <>
              {" "}
              <span className="hv-pill hv-pill--outline">{pill}</span>
            </>
          )}
        </h2>
        {intro && <div className="v2-split-intro">{intro}</div>}
        {cta && <PillButton href={cta.href}>{cta.label}</PillButton>}
      </div>
      <div className="v2-split-panel">{children}</div>
    </section>
  );
}

/** Numbered rows inside a split panel. Rows with detail expand like an accordion. */
export function NumberedList({
  items,
}: {
  items: { title: string; chip?: string; body?: ReactNode }[];
}) {
  return (
    <ol className="v2-numbered">
      {items.map((item, i) =>
        item.body ? (
          <li key={item.title}>
            <details open={i === 0}>
              <summary>
                <span className="v2-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="v2-numbered-title">{item.title}</span>
                <span className="v2-plus" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </summary>
              <div className="v2-numbered-body">
                {item.chip && <span className="v2-chip">{item.chip}</span>}
                {item.body}
              </div>
            </details>
          </li>
        ) : (
          <li key={item.title} className="v2-numbered-static">
            <span className="v2-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="v2-numbered-title">{item.title}</span>
          </li>
        ),
      )}
    </ol>
  );
}

/** "At a glance" table: caps label on the left, value on the right. */
export function GlanceTable({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="v2-glance">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Dark stats band. Only pass facts that are already published elsewhere. */
export function StatsBand({
  stats,
  aside,
}: {
  stats: readonly { value: string; label: string }[];
  aside?: ReactNode;
}) {
  return (
    <div className={`hv-stats v2-stats${aside ? "" : " v2-stats--plain"}`}>
      {stats.map((st) => (
        <div key={st.label} className="hv-stat">
          <span className="hv-stat-value">{st.value}</span>
          <span className="hv-stat-label">{st.label}</span>
        </div>
      ))}
      {aside && <div className="hv-stat-cta">{aside}</div>}
    </div>
  );
}

/** White rounded panel on the soft page background. */
export function Panel({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div className={`v2-wrap v2-panel-wrap ${className}`} id={id}>
      <div className="hv-panel v2-panel">{children}</div>
    </div>
  );
}

/** Pill links (industries, capabilities). */
export function PillLinks({
  items,
}: {
  items: { label: string; href?: string; icon?: ReactNode }[];
}) {
  return (
    <ul className="hv-industries">
      {items.map((it) => {
        const inner = (
          <>
            <span className="hv-industry-icon" aria-hidden="true">
              {it.icon}
            </span>
            <span>{it.label}</span>
            {it.href ? (
              <span className="hv-arrow hv-arrow--soft" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            ) : (
              <span aria-hidden="true" />
            )}
          </>
        );
        return (
          <li key={it.label}>
            {it.href ? (
              <Link href={it.href} className="hv-industry">
                {inner}
              </Link>
            ) : (
              <div className="hv-industry hv-industry--static">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** "Let's talk": copy and the real contact form. */
export function LetsTalk() {
  return (
    <section className="v2-wrap hv-talk" aria-labelledby="hv-talk-title">
      <div className="hv-talk-copy">
        <h2 id="hv-talk-title">
          <span className="hv-pill hv-pill--solid">{home.talkTitle}</span>
        </h2>
        <p className="hv-talk-text">{home.talkText}</p>
        <p className="hv-talk-note">{home.talkNote}</p>
        <a className="hv-talk-address" href={site.mapUrl} target="_blank" rel="noopener noreferrer">
          <MapPin size={18} aria-hidden="true" />
          <span>{site.address}</span>
        </a>
      </div>
      <div className="hv-talk-form">
        <ContactForm />
      </div>
    </section>
  );
}

/** Page background wrapper for the redesigned pages. */
export function V2Page({ children }: { children: ReactNode }) {
  return <div className="home-v2 v2-page">{children}</div>;
}
