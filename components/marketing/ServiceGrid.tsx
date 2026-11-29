import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  ChartScatter,
  Code2,
  Cpu,
  Database,
  LayoutDashboard,
} from "lucide-react";
import type { Service } from "@/content/site";

const icons = {
  engineering: BrainCircuit,
  data: ChartScatter,
  marketing: ChartNoAxesCombined,
  web: Code2,
  pipeline: Database,
  software: Cpu,
  design: LayoutDashboard,
};

/** Homepage overview: every discipline side by side, each card links to its service page. */
export default function ServiceGrid({ services }: { services: readonly Service[] }) {
  return (
    <ol className="service-grid">
      {services.map((service, index) => {
        const Icon = icons[service.icon];
        return (
          <li key={service.slug} className="service-tile">
            <div className="service-tile-top">
              <span className="service-tile-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="service-tile-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
            </div>
            <h3>
              <Link href={`/services/${service.slug}`} className="service-tile-link">
                {service.title}
              </Link>
            </h3>
            <p>{service.intro}</p>
            <ul className="service-tile-tags">
              {service.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="service-tile-more" aria-hidden="true">
              {service.link}
              <ArrowUpRight size={16} />
            </span>
          </li>
        );
      })}
    </ol>
  );
}
