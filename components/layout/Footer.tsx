import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react";
import { site, services } from "@/content/site";

const socialIcons = { linkedin: Linkedin, instagram: Instagram, youtube: Youtube } as const;

export default function Footer() {
  const social = site.social.filter((s) => s.url);
  const L = site.footerLabels;
  return (
    <footer className="site-footer sf">
      <div className="sf-wrap">
        <div className="sf-grid">
          <div className="sf-col sf-brand">
            <Link href="/" className="wordmark" aria-label={site.name}>
              <Image
                src={site.logo}
                alt={site.name}
                width={352}
                height={352}
                sizes="176px"
                className="brand-logo"
              />
            </Link>
            <p className="sf-tagline">{site.footer}</p>
            <h3 className="sf-caps">{L.getInTouch}</h3>
            <a className="sf-contact" href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden="true" />
              {site.email}
            </a>
            <a className="sf-contact" href={`tel:${site.phone.replace(/ /g, "")}`}>
              <Phone size={16} aria-hidden="true" />
              {site.phone}
            </a>
            {social.length > 0 && (
              <div className="sf-social">
                <h3>{site.followLabel}</h3>
                <ul>
                  {social.map((s) => {
                    const Icon = socialIcons[s.network as keyof typeof socialIcons];
                    return (
                      <li key={s.network}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${site.name} on ${s.label}`}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <nav className="sf-col" aria-label={L.menu}>
            <h3>{L.menu}</h3>
            <ul className="sf-links">
              {site.footerMenu.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="sf-col" aria-label={site.servicesLabel}>
            <h3>{site.servicesLabel}</h3>
            <ul className="sf-links">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sf-col">
            <h3>{L.products}</h3>
            <ul className="sf-links sf-products">
              {site.products.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span className="sf-accent">{item.label}</span>
                    <span className="sf-muted">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="sf-office-title">{L.office}</h3>
            <p className="sf-accent">{site.officeLabel}</p>
            <address className="sf-address">
              {site.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a className="sf-directions" href={site.mapUrl} target="_blank" rel="noopener noreferrer">
              {L.directions}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="sf-bottom">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.rights}
          </p>
          <ul>
            {site.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
