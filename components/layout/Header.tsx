"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { site, services } from "@/content/site";
import { Container } from "@/components/marketing/shared";

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  function closeDropdowns(except?: Element | null) {
    headerRef.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((detail) => {
        if (detail !== except) detail.open = false;
      });
  }

  useEffect(() => {
    setOpen(false);
    closeDropdowns();
  }, [pathname]);

  useEffect(() => {
    let pointerActive = false;
    function endPointer() {
      pointerActive = false;
    }
    function dismissOutside(event: Event) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (event.type === "pointerdown") pointerActive = true;
      if (!headerRef.current?.contains(target)) {
        closeDropdowns();
        setOpen(false);
        return;
      }
      // Keep mobile targets still until their click completes. Keyboard focus
      // changes can safely dismiss a previous dropdown immediately.
      if (pointerActive) return;
      const detail =
        target instanceof Element ? target.closest("details") : null;
      closeDropdowns(detail);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const focused = document.activeElement;
      if (!focused || !headerRef.current?.contains(focused)) return;
      const detail = focused.closest("details[open]");
      closeDropdowns();
      if (detail) detail.querySelector<HTMLElement>("summary")?.focus();
      else {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("pointerup", endPointer);
    document.addEventListener("pointercancel", endPointer);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("pointerup", endPointer);
      document.removeEventListener("pointercancel", endPointer);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        {site.skip}
      </a>
      <header className="site-header" ref={headerRef}>
        <Container>
          <Link
            href="/"
            className="wordmark"
            onClick={() => {
              closeDropdowns();
              setOpen(false);
            }}
            aria-label={site.name}
          >
            <Image
              src={site.logo}
              alt={site.name}
              width={1566}
              height={1038}
              sizes="132px"
              className="brand-logo"
              priority
            />
            <svg
              className="brand-santa-hat"
              viewBox="0 0 64 48"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M10 35C13 19 23 5 36 5c10 0 17 8 18 20l-9 3c-2-8-5-11-9-11 1 7 5 13 8 19Z" fill="#C83D43" />
              <path d="M15 33C20 17 27 9 36 5c-6 7-10 17-11 29Z" fill="#E45B5E" />
              <path d="M39 10c5 3 8 9 9 16l-3 2c-2-8-5-11-9-11Z" fill="#A82A35" />
              <rect x="6" y="31" width="43" height="12" rx="6" fill="#FFF8EA" />
              <path d="M11 39h33" stroke="#E7DDCB" strokeWidth="3" strokeLinecap="round" />
              <circle cx="53" cy="28" r="8" fill="#FFF8EA" />
              <circle cx="55" cy="26" r="3" fill="#FFFDF7" />
            </svg>
          </Link>
          <button
            className="mobile-toggle"
            ref={toggleRef}
            aria-expanded={open}
            aria-controls="site-navigation"
            aria-label={open ? site.menuClose : site.menuOpen}
            onClick={() => {
              closeDropdowns();
              setOpen(!open);
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="site-navigation"
            className={`site-nav ${open ? "is-open" : ""}`}
            aria-label="Main navigation"
            onClick={(event) => {
              if (!(event.target instanceof Element)) return;
              const summary = event.target.closest("summary");
              if (summary) closeDropdowns(summary.closest("details"));
              if (event.target.closest("a")) {
                closeDropdowns();
                setOpen(false);
              }
            }}
          >
            <details className="services-dropdown">
              <summary>
                {site.servicesLabel}
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <div className="dropdown-panel">
                {services.map((service) => (
                  <Link
                    href={`/services/${service.slug}`}
                    key={service.slug}
                    onClick={(event) => {
                      setOpen(false);
                      event.currentTarget
                        .closest("details")
                        ?.removeAttribute("open");
                    }}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </details>
            <details className="services-dropdown">
              <summary>
                {site.productsLabel}
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <div className="dropdown-panel">
                {site.products.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(event) => {
                      setOpen(false);
                      event.currentTarget
                        .closest("details")
                        ?.removeAttribute("open");
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              className="marketing-button nav-cta"
              href="/contact"
              onClick={() => setOpen(false)}
            >
              {site.headerCta}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </nav>
        </Container>
      </header>
    </>
  );
}
