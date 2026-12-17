"use client";
/* eslint-disable @next/next/no-img-element -- Exact port of the approved design; the Cloudflare build serves images unoptimised. */
/* Real-estate experience: ported from resouress/DetaLabs AI website redesign/Homepage.dc.html.
   Inline styles mirror the design. Responsive values live in CSS variables switched by a
   container query in app/real-estate/real-estate.css (same 760px breakpoint as the design). */
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Link from "next/link";
import { floorplanWalkthroughVideo, modelToFilmVideo, sierraFoldVideo } from "@/content/property-films";

export type RealEstatePost = {
  id: string;
  slug: string;
  title: string;
  image: string | null;
  category: string | null;
  date: string;
  dateTime: string;
};

type Crop = { l: string; t: string; w: string; h: string };

const reelItems = [
  { ...sierraFoldVideo, ratio: "16:9", desc: "hillside villa film", r: 16 / 9 },
  { src: "/media/real-estate/reel_exterior.mp4", poster: "/media/real-estate/posters/reel_exterior.jpg", ratio: "9:16", desc: "Mediterranean villa exterior", r: 9 / 16 },
  { ...floorplanWalkthroughVideo, ratio: "9:16", desc: "walkthrough from floor plans", r: 9 / 16 },
  { src: "/media/real-estate/photos_to_film.mp4", poster: "/media/real-estate/posters/photos_to_film.jpg", ratio: "4:5", desc: "walkthrough from listing photos", r: 4 / 5 },
  { src: "/media/real-estate/reel_presenter.mp4", poster: "/media/real-estate/posters/reel_presenter.jpg", ratio: "9:16", desc: "presenter by the fireplace", r: 9 / 16 },
  { ...modelToFilmVideo, ratio: "1:1", desc: "photoreal film from a 3D model", r: 1 },
  { src: "/media/real-estate/Gen1 final edit v2.mp4", poster: "/media/real-estate/posters/gen1-final-edit-v2.jpg", ratio: "9:16", desc: "property presenter reel outside a modern home", r: 9 / 16 },
];
// Duplicated so the marquee can loop seamlessly.
const reel = [...reelItems, ...reelItems];

const cmp = [
  { k: "Property must exist", a: "Yes, finished and furnished", b: "No, works from floor plans" },
  { k: "Shoot day", a: "Crew, weather and access to book", b: "None for 3D shots" },
  { k: "A change after delivery", a: "New shoot date", b: "Edit the scene and re-render" },
  { k: "Typical turnaround", a: "Weeks", b: "Days, not months" },
  { k: "Reuse", a: "One shoot, one set of shots", b: "Same model for tours, video and web" },
];

const cropBefore: Crop = { l: "-12.41%", t: "-22.88%", w: "248.28%", h: "144.07%" };
const cropAfter: Crop = { l: "-135.17%", t: "-22.88%", w: "248.28%", h: "144.07%" };

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Design "Media" component: muted looping video that plays only while on screen. */
function Media({
  kind,
  src,
  poster,
  desc,
  fill = false,
  radius = "0px",
  pos = "50% 50%",
  crop,
  ratio = "16:9",
  style,
}: {
  kind: "VIDEO" | "IMAGE";
  src: string;
  poster?: string;
  desc: string;
  fill?: boolean;
  radius?: string;
  pos?: string;
  crop?: Crop;
  ratio?: string;
  style?: CSSProperties;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setReduced(true); // Poster only; the visitor can start playback with the controls.
      return;
    }
    el.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: fill ? "100%" : "auto",
        aspectRatio: fill ? "auto" : ratio.replace(":", " / "),
        background: "#0d2645",
        overflow: "hidden",
        borderRadius: radius,
        ...style,
      }}
    >
      {kind === "VIDEO" ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          controls={reduced}
          aria-label={desc}
          style={{
            position: "absolute",
            left: crop ? crop.l : "0%",
            top: crop ? crop.t : "0%",
            width: crop ? crop.w : "100%",
            height: crop ? crop.h : "100%",
            maxWidth: "none",
            objectFit: crop ? "fill" : "cover",
            objectPosition: pos,
            display: "block",
          }}
        />
      ) : (
        <img
          src={src}
          alt={desc}
          loading="lazy"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, display: "block" }}
        />
      )}
    </div>
  );
}

/** Drag/keyboard compare slider state (design "mkWipe"). */
function useWipe() {
  const [value, setValue] = useState(50);
  const touched = useRef(false);
  const dragging = useRef(false);
  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setValue(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return {
    value,
    pct: `${value}%`,
    touched,
    setValue,
    down: (e: PointerEvent<HTMLDivElement>) => {
      touched.current = true;
      dragging.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
      fromPointer(e);
    },
    move: (e: PointerEvent<HTMLDivElement>) => {
      if (dragging.current) fromPointer(e);
    },
    up: () => {
      dragging.current = false;
    },
    key: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      touched.current = true;
      const d = e.key === "ArrowLeft" ? -5 : 5;
      setValue((v) => Math.max(0, Math.min(100, v + d)));
    },
  };
}

export default function RealEstateExperience({ posts }: { posts: RealEstatePost[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wipeA = useWipe();
  const wipeB = useWipe();
  const wipes = useRef({ wa: wipeA, wb: wipeB });
  wipes.current = { wa: wipeA, wb: wipeB };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const frames = new Set<number>();
    const raf = (fn: FrameRequestCallback) => {
      const id = requestAnimationFrame((t) => {
        frames.delete(id);
        fn(t);
      });
      frames.add(id);
    };
    const fire = (el: HTMLElement) => {
      el.classList.remove("re-pending");
      if (el.dataset.count) {
        const to = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / 1700);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + suffix;
          if (p < 1) raf(tick);
        };
        raf(tick);
      }
      const key = el.dataset.wipe as "wa" | "wb" | undefined;
      if (key) {
        const t0 = performance.now() + 500;
        const tick = (now: number) => {
          const w = wipes.current[key];
          if (w.touched.current) return;
          const p = Math.max(0, Math.min(1, (now - t0) / 2800));
          const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          w.setValue(50 - 24 * Math.sin(e * Math.PI * 2));
          if (p < 1) raf(tick);
        };
        raf(tick);
      }
    };
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fire(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    // Only elements below the first screen are hidden before they animate in, so nothing
    // already visible flickers and content stays readable if scripts fail to load.
    const fold = window.innerHeight;
    root.querySelectorAll<HTMLElement>("[data-reveal],[data-bar],[data-count],[data-wipe]").forEach((el) => {
      if (el.closest(".re-hero")) return; // The hero intro is pure CSS.
      if (el.getBoundingClientRect().top < fold) return;
      if (el.dataset.reveal !== undefined || el.dataset.bar !== undefined) el.classList.add("re-pending");
      if (el.dataset.count) el.textContent = "0" + (el.dataset.suffix || "");
      io.observe(el);
    });

    // Film strip marquee.
    const track = root.querySelector<HTMLElement>("[data-marquee]");
    let x = 0;
    let last = performance.now();
    let loop = 0;
    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (track) {
        const half = track.scrollWidth / 2;
        x -= dt * 0.035;
        if (half > 0 && -x >= half) x += half;
        track.style.transform = `translate3d(${x}px,0,0)`;
      }
      loop = requestAnimationFrame(step);
    };
    if (track) loop = requestAnimationFrame(step);

    return () => {
      io.disconnect();
      cancelAnimationFrame(loop);
      frames.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  return (
    <div className="re-shell">
      <div className="re-page" ref={rootRef}>
          <nav className="re-subnav" aria-label="On this page">
            <a href="#fix1">Lead systems</a><a href="#fix2">Property films</a><a href="#proof">Proof</a><a href="#journal">Journal</a><a href="#cta" className="re-subnav-cta">Book a demo</a>
          </nav>
        
          {/* 1 HERO */}
          <header className="re-hero" data-screen-label="01 Hero" style={{ position: "relative", minHeight: "calc(100svh - 76px)", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", textAlign: "center", padding: "120px var(--re-gx) 0", overflow: "hidden" }}>
            <Media kind="VIDEO" fill {...sierraFoldVideo} ratio="16:9" desc="Sierra Fold property film" style={{ position: "absolute", inset: "0" }} />
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "linear-gradient(180deg, rgba(5,15,31,.62) 0%, rgba(5,15,31,.08) 26%, rgba(5,15,31,.3) 52%, rgba(5,15,31,.94) 100%)" }}></div>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px", maxWidth: "1400px" }}>
              <div data-reveal="0" style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(20px, 2.1cqw, 30px)", color: "#f5d77a", "--d": "0ms" } as CSSProperties}>What happens to your leads after 6pm?</div>
              <h1 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(38px, 4.8cqw, 62px)", lineHeight: ".93", letterSpacing: "-.025em" }}>
                <span data-reveal="120" style={{ display: "block", "--d": "120ms" } as CSSProperties}>Every lead answered.</span>
                <span data-reveal="260" style={{ display: "block", "--d": "260ms" } as CSSProperties}>Every property seen</span>
                <span data-reveal="400" style={{ display: "block", fontStyle: "normal", color: "#f5d77a", "--d": "400ms" } as CSSProperties}>before it is built.</span>
              </h1>
              <p data-reveal="560" style={{ margin: "0", fontSize: "clamp(16px, 1.4cqw, 19px)", lineHeight: "1.55", color: "#e2e8f0", maxWidth: "600px", textWrap: "pretty", "--d": "560ms" } as CSSProperties}>We build the systems that answer and analyse every lead, and the visuals that make a property sell before it is built.</p>
              <div data-reveal="680" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", "--d": "680ms" } as CSSProperties}>
                <a href="#cta" style={{ fontSize: "16px", fontWeight: "700", padding: "18px 32px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}>Book a demo</a>
                <a href="#work" style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "16px", fontWeight: "600", padding: "18px 30px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.5)", background: "rgba(7,21,40,.25)" }}><span style={{ width: "0", height: "0", borderLeft: "9px solid #ffffff", borderTop: "6px solid transparent", borderBottom: "6px solid transparent" }}></span>Watch our work</a>
              </div>
            </div>
            <div style={{ position: "relative", alignSelf: "stretch", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", marginTop: "9svh", padding: "22px 0 26px", borderTop: "1px solid rgba(255,255,255,.16)", fontSize: "11px", fontWeight: "600", letterSpacing: ".18em", textTransform: "uppercase", color: "#cbd5e1" }}>
              <span>AI &amp; technology · Sri Lanka · since 2022</span><span>Clients in the Gulf, Europe, UK, Australia and Asia</span>
            </div>
          </header>
        
          {/* 2 LEAKS */}
          <section data-screen-label="02 Leaks" style={{ position: "relative", background: "#eef2f7", color: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(11cqw, 88px)" }}>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-brush)", backgroundSize: "1100px 1100px", opacity: ".55" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "min(7cqw, 84px)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#a8841a", "--d": "0ms" } as CSSProperties}>The four leaks</div>
                  <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(30px, 3.1cqw, 40px)", lineHeight: ".98", letterSpacing: "-.02em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>Where good leads</span><span data-reveal="200" style={{ display: "block", fontStyle: "normal", "--d": "200ms" } as CSSProperties}>go quiet.</span></h2>
                </div>
                <p data-reveal="300" style={{ margin: "0", maxWidth: "380px", fontSize: "16px", lineHeight: "1.55", color: "#334155", textWrap: "pretty", "--d": "300ms" } as CSSProperties}>When the sales don&apos;t come, the campaign gets the blame, not the follow-up.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "grid", gridTemplateColumns: "var(--re-ledger-cols)", gap: "10px min(5cqw, 60px)", alignItems: "end", padding: "min(3.4cqw, 41px) 0 min(3.6cqw, 43px)", borderTop: "1px solid rgba(7,21,40,.28)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignSelf: "start", paddingTop: "min(1cqw, 12px)" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", color: "#475569" }}>01</span><span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(23px, 2.3cqw, 29px)", color: "#a8841a" }}>Missed</span></div>
                  <div data-count="73" data-suffix="%" style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(99px, 7.8cqw, 100px)", lineHeight: ".78", letterSpacing: "-.05em", fontVariantNumeric: "tabular-nums" }}>73%</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "min(0.6cqw, 7px)" }}>
                    <p style={{ margin: "0", fontSize: "clamp(18px, 1.6cqw, 22px)", lineHeight: "1.4", textWrap: "pretty" }}>of phone inquiries to big real estate brands got no follow-up within 24 hours.</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}><div style={{ height: "3px", background: "rgba(7,21,40,.14)" }}><div data-bar="73" style={{ width: "73%", height: "100%", background: "#c9a227" }}></div></div><div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", color: "#475569" }}><span>No follow-up in 24 h</span><span>73 of 100</span></div></div>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#475569" }}>Pied Piper, 2026 Real Estate Lead Handling Effectiveness Study · US study</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "var(--re-ledger-cols)", gap: "10px min(5cqw, 60px)", alignItems: "end", padding: "min(3.4cqw, 41px) 0 min(3.6cqw, 43px)", borderTop: "1px solid rgba(7,21,40,.28)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignSelf: "start", paddingTop: "min(1cqw, 12px)" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", color: "#475569" }}>02</span><span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(23px, 2.3cqw, 29px)", color: "#a8841a" }}>Slow</span></div>
                  <div data-count="7" data-suffix="x" style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(99px, 7.8cqw, 100px)", lineHeight: ".78", letterSpacing: "-.05em" }}>7x</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "min(0.6cqw, 7px)" }}>
                    <p style={{ margin: "0", fontSize: "clamp(18px, 1.6cqw, 22px)", lineHeight: "1.4", textWrap: "pretty" }}>Leads contacted within one hour are 7x more likely to qualify.</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", color: "#475569" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}><div style={{ height: "3px", background: "rgba(7,21,40,.14)" }}><div data-bar="100" style={{ width: "100%", height: "100%", background: "#c9a227" }}></div></div><span>Within one hour</span></div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}><div style={{ height: "3px", background: "rgba(7,21,40,.14)" }}><div data-bar="14.3" style={{ width: "14.3%", height: "100%", background: "#475569" }}></div></div><span>One hour later</span></div>
                    </div>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#475569" }}>Oldroyd, McElheran and Elkington, Harvard Business Review, 2011 · US study</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "var(--re-ledger-cols)", gap: "10px min(5cqw, 60px)", alignItems: "end", padding: "min(3.4cqw, 41px) 0 min(3.6cqw, 43px)", borderTop: "1px solid rgba(7,21,40,.28)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignSelf: "start", paddingTop: "min(1cqw, 12px)" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", color: "#475569" }}>03</span><span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(23px, 2.3cqw, 29px)", color: "#a8841a" }}>Unseen</span></div>
                  <div data-count="83" data-suffix="%" style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(99px, 7.8cqw, 100px)", lineHeight: ".78", letterSpacing: "-.05em", fontVariantNumeric: "tabular-nums" }}>83%</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "min(0.6cqw, 7px)" }}>
                    <p style={{ margin: "0", fontSize: "clamp(18px, 1.6cqw, 22px)", lineHeight: "1.4", textWrap: "pretty" }}>of buyers&apos; agents say staging helps buyers picture the home.</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}><div style={{ height: "3px", background: "rgba(7,21,40,.14)" }}><div data-bar="83" style={{ width: "83%", height: "100%", background: "#c9a227" }}></div></div><div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", color: "#475569" }}><span>Staging helps</span><span>83 of 100</span></div></div>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#475569" }}>National Association of Realtors, 2025 Profile of Home Staging · US study</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "var(--re-ledger-cols)", gap: "10px min(5cqw, 60px)", alignItems: "end", padding: "min(3.4cqw, 41px) 0 min(3.6cqw, 43px)", borderTop: "1px solid rgba(7,21,40,.28)", borderBottom: "1px solid rgba(7,21,40,.28)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignSelf: "start", paddingTop: "min(1cqw, 12px)" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", color: "#475569" }}>04</span><span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(23px, 2.3cqw, 29px)", color: "#a8841a" }}>Unheard</span></div>
                  <div style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(99px, 7.8cqw, 100px)", lineHeight: ".78", letterSpacing: "-.05em" }}>100s</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "min(0.6cqw, 7px)" }}>
                    <p style={{ margin: "0", fontSize: "clamp(18px, 1.6cqw, 22px)", lineHeight: "1.4", textWrap: "pretty" }}>Agencies make hundreds of calls a week; managers hear a handful.</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", color: "#475569" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}><div style={{ height: "3px", background: "rgba(7,21,40,.14)" }}><div data-bar="100" style={{ width: "100%", height: "100%", background: "#475569" }}></div></div><span>Calls made</span></div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}><div style={{ height: "3px", background: "rgba(7,21,40,.14)" }}><div data-bar="3" style={{ width: "3%", height: "100%", background: "#c9a227" }}></div></div><span>Calls a manager hears</span></div>
                    </div>
                    <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#475569" }}>How many does your manager hear?</span>
                  </div>
                </div>
              </div>
              <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(35px, 4.1cqw, 53px)", lineHeight: ".95", letterSpacing: "-.025em" }}><span data-reveal="0" style={{ display: "block", "--d": "0ms" } as CSSProperties}>Your campaigns bring the leads.</span><span data-reveal="160" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "160ms" } as CSSProperties}>Then they leak.</span></h2>
              <p style={{ margin: "calc(-1 * min(3cqw, 36px)) 0 0", fontSize: "14px", color: "#334155" }}>Research from the US property market. The leaks are the same everywhere.</p>
            </div>
          </section>
        
          {/* REEL STRIP */}
          <section id="work" data-screen-label="Work reel" style={{ position: "relative", padding: "min(7cqw, 84px) 0 min(6cqw, 72px)", background: "#071528" }}>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "12px", padding: "0 var(--re-gx) 32px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#e0bf5a" }}>Property films we have made</div>
              <div style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "20px", color: "#94a3b8" }}>Exteriors, walkthroughs, vertical reels</div>
            </div>
            <div style={{ position: "relative", overflow: "hidden" }}>
              <div data-marquee="1" style={{ display: "flex", gap: "14px", width: "max-content", paddingLeft: "var(--re-gx)", willChange: "transform" }}>
                {reel.map((it, i) => (<Fragment key={i}>
                  <div style={{ position: "relative", flex: "none", width: `calc(var(--re-reel-h) * ${it.r})`, height: "var(--re-reel-h)" }}>
                    <Media kind="VIDEO" fill style={{ position: "absolute", inset: "0" }} src={it.src} poster={it.poster} ratio={it.ratio} desc={it.desc} radius="3px" />
                  </div>
                </Fragment>))}
              </div>
            </div>
          </section>
        
          {/* 3 FIX 1 */}
          <section id="fix1" data-screen-label="03 Fix 1" style={{ position: "relative", padding: "min(6cqw, 72px) var(--re-gx) min(12cqw, 96px)", background: "#071528", borderTop: "1px solid rgba(255,255,255,.1)" }}>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "min(9cqw, 108px)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px", paddingTop: "min(5cqw, 60px)" }}>
                <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#e0bf5a", "--d": "0ms" } as CSSProperties}>Fix 1 · Lead and call intelligence</div>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(38px, 4.3cqw, 55px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>No lead lost,</span><span data-reveal="220" style={{ display: "block", fontStyle: "normal", color: "#f5d77a", "--d": "220ms" } as CSSProperties}>every call learned from.</span></h2>
                <p data-reveal="340" style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#cbd5e1", maxWidth: "520px", "--d": "340ms" } as CSSProperties}>Three systems that make sure no inquiry is lost.</p>
              </div>
        
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split57)", gap: "48px min(5cqw, 60px)", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "6px 12px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#071528" }}></span>LIVE</span><span style={{ fontSize: "12px", color: "#94a3b8" }}>01 / 03</span></div>
                  <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(36px, 3.2cqw, 41px)", lineHeight: ".95", letterSpacing: "-.02em" }}>StelVoice</h3>
                  <p style={{ margin: "0", fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(22px, 2cqw, 28px)", lineHeight: "1.2", color: "#f5d77a" }}>Every sales call scored, mapped and coached.</p>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Scored against the agency&apos;s own script</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>Upload MP3 or WAV calls; we transcribe and check each one against your rules and KPIs.</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Sentiment mapped across the whole call</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>Shows the moment a customer turns from negative to positive, and what the agent said.</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Team and manager views</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>Compare agents and teams, see repeat mistakes at a glance.</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,.14)", borderBottom: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>AI coaching points per agent</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>Specific, call-by-call suggestions managers can act on.</span></div>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div data-reveal="0" style={{ background: "#f8fafc", color: "#071528", borderRadius: "12px", overflow: "hidden", boxShadow: "0 50px 100px rgba(0,0,0,.5)", "--d": "0ms" } as CSSProperties}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "14px 18px", borderBottom: "1px solid rgba(7,21,40,.1)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: "13px" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", fontSize: "14px" }}><span style={{ width: "10px", height: "10px", borderRadius: "3px", background: "#c9a227" }}></span>StelVoice</span>
                        <span className="re-desk"><span style={{ display: "flex", gap: "16px", color: "#64748b" }}><span style={{ color: "#071528", fontWeight: "700" }}>Call</span><span>Team</span><span>Coaching</span></span></span>
                      </div>
                      <span style={{ fontFamily: "var(--re-mono)", fontSize: "10.5px", letterSpacing: ".06em", padding: "4px 8px", borderRadius: "4px", background: "rgba(7,21,40,.07)", color: "#475569" }}>ILLUSTRATIVE CALL</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "18px" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "10px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Inbound inquiry · 2-bed apartment</span><span style={{ fontSize: "12.5px", color: "#64748b" }}>Agent A · 9:12 · scored against your script</span></div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "42px", lineHeight: "1" }}>4/5</span><span style={{ fontSize: "12px", color: "#64748b" }}>script steps</span></div>
                      </div>
                      <div style={{ border: "1px solid rgba(7,21,40,.1)", borderRadius: "8px", padding: "14px 14px 10px", background: "#ffffff" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "700", marginBottom: "10px" }}><span>Customer sentiment over time</span><span style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: "500", color: "#64748b" }}><span style={{ width: "14px", height: "2px", background: "#c9a227" }}></span>Customer</span></div>
                        <div style={{ position: "relative", height: "190px" }}>
                          <div style={{ position: "absolute", left: "0", top: "0", bottom: "22px", width: "30px", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "var(--re-mono)", fontSize: "9.5px", color: "#7b8ba0" }}><span>1.0</span><span>0.0</span><span>-1.0</span></div>
                          <div style={{ position: "absolute", left: "34px", right: "0", top: "0", bottom: "22px" }}>
                            <div style={{ position: "absolute", left: "0", right: "0", top: "50%", height: "1px", background: "rgba(7,21,40,.18)" }}></div>
                            <div style={{ position: "absolute", left: "0", right: "0", top: "0", height: "1px", background: "rgba(7,21,40,.06)" }}></div>
                            <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "1px", background: "rgba(7,21,40,.06)" }}></div>
                            <svg viewBox="0 0 600 180" preserveAspectRatio="none" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible" }}>
                              <polygon points="0,82.5 33.3,93.75 66.7,105 100,116.25 133.3,112.5 166.7,127.5 200,131.25 233.3,135 266.7,123.75 300,86.25 333.3,67.5 366.7,60 400,63.75 433.3,52.5 466.7,48.75 500,43.5 533.3,45 566.7,37.5 600,36 600,90 0,90" fill="rgba(201,162,39,.12)"></polygon>
                              <polyline points="0,82.5 33.3,93.75 66.7,105 100,116.25 133.3,112.5 166.7,127.5 200,131.25 233.3,135 266.7,123.75 300,86.25 333.3,67.5 366.7,60 400,63.75 433.3,52.5 466.7,48.75 500,43.5 533.3,45 566.7,37.5 600,36" fill="none" stroke="#b8921f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"></polyline>
                            </svg>
                            <div style={{ position: "absolute", left: "44.44%", top: "0", bottom: "0", width: "0", borderLeft: "1px dashed #071528" }}></div>
                            <div style={{ position: "absolute", left: "44.44%", top: "68.75%", width: "11px", height: "11px", margin: "-5.5px 0 0 -5.5px", borderRadius: "50%", background: "#071528", border: "2px solid #ffffff" }}></div>
                            <div style={{ position: "absolute", left: "calc(44.44% + 12px)", top: "6px", maxWidth: "200px", padding: "8px 10px", borderRadius: "6px", background: "#071528", color: "#f8fafc", fontSize: "11.5px", lineHeight: "1.35" }}>Objection handled at 4:00, sentiment turns positive</div>
                          </div>
                          <div style={{ position: "absolute", left: "34px", right: "0", bottom: "0", display: "flex", justifyContent: "space-between", fontFamily: "var(--re-mono)", fontSize: "9.5px", color: "#7b8ba0" }}><span>0:00</span><span>1:00</span><span>2:00</span><span>3:00</span><span>4:00</span><span>5:00</span><span>6:00</span><span>7:00</span><span>8:00</span><span>9:00</span></div>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "10px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", border: "1px solid rgba(7,21,40,.1)", borderRadius: "8px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", color: "#64748b" }}>Script checklist</span>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12.5px" }}>
                            <span style={{ display: "flex", gap: "8px", alignItems: "center" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#071528" }}></span>Greeting and intro</span>
                            <span style={{ display: "flex", gap: "8px", alignItems: "center" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#071528" }}></span>Needs and budget</span>
                            <span style={{ display: "flex", gap: "8px", alignItems: "center" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#071528" }}></span>Objection handled</span>
                            <span style={{ display: "flex", gap: "8px", alignItems: "center" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#071528" }}></span>Viewing offered</span>
                            <span style={{ display: "flex", gap: "8px", alignItems: "center", color: "#a8841a" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", border: "1.5px solid #b8921f" }}></span>Financing asked</span>
                          </div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", borderRadius: "8px", background: "#071528", color: "#f8fafc" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", color: "#e0bf5a" }}>AI coaching · Agent A</span>
                          <span style={{ fontSize: "13px", lineHeight: "1.45" }}>Ask about financing before you offer a viewing slot.</span>
                          <span style={{ fontSize: "11.5px", lineHeight: "1.4", color: "#94a3b8" }}>Missed on this call. Repeated in 3 of the agent&apos;s last calls.</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "12px", border: "1px solid rgba(7,21,40,.1)", borderRadius: "8px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", color: "#64748b" }}>Team view</span>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span>Agent A</span><div style={{ height: "4px", background: "rgba(7,21,40,.08)" }}><div data-bar="80" style={{ width: "80%", height: "100%", background: "#071528" }}></div></div></div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span>Agent B</span><div style={{ height: "4px", background: "rgba(7,21,40,.08)" }}><div data-bar="62" style={{ width: "62%", height: "100%", background: "#071528" }}></div></div></div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}><span>Agent C</span><div style={{ height: "4px", background: "rgba(7,21,40,.08)" }}><div data-bar="71" style={{ width: "71%", height: "100%", background: "#071528" }}></div></div></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: "12.5px", color: "#94a3b8" }}>Illustrative call. Agents, scores and coaching points are examples. Built for a Sri Lankan real estate developer.</span>
                </div>
              </div>
        
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split57)", gap: "48px min(5cqw, 60px)", alignItems: "start" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "5px 12px", borderRadius: "999px", border: "1px solid #c9a227", color: "#e0bf5a" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c9a227" }}></span>PILOT PROGRAMME</span><span style={{ fontSize: "12px", color: "#94a3b8" }}>02 / 03</span></div>
                  <p style={{ margin: "-10px 0 0", fontSize: "13.5px", lineHeight: "1.5", color: "#f5d77a" }}>Limited pilots open now: set up on your numbers, reviewed weekly with you.</p>
                  <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(33px, 2.9cqw, 37px)", lineHeight: ".95", letterSpacing: "-.02em" }}>AI voice agent</h3>
                  <p style={{ margin: "0", fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(22px, 2cqw, 28px)", lineHeight: "1.2", color: "#f5d77a" }}>Every call answered, day and night.</p>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#cbd5e1", maxWidth: "460px", textWrap: "pretty" }}>Answers overflow and after-hours calls, so there is no more voicemail at 8pm on a Sunday. It says it is an AI, asks your questions, books viewings or hands over to an agent, and sends the team a summary.</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0", padding: "28px", borderRadius: "12px", background: "#0b1f3a", border: "1px solid rgba(255,255,255,.1)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", marginBottom: "24px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#94a3b8" }}><span>How a call flows</span><span style={{ fontFamily: "var(--re-mono)", fontWeight: "400", letterSpacing: ".04em" }}>Sun 20:14 · office closed</span></div>
                  <div style={{ display: "grid", gridTemplateColumns: "44px minmax(0,1fr)", gap: "0 18px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "50%", border: "1px solid #c9a227", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--re-serif)", fontSize: "20px" }}>1</span><span style={{ flex: "1", width: "1px", minHeight: "18px", background: "rgba(255,255,255,.18)" }}></span></div>
                    <div style={{ padding: "10px 0 26px", fontSize: "18px", fontWeight: "600" }}>Caller rings the agency</div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "50%", background: "#c9a227", color: "#071528", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--re-serif)", fontSize: "20px" }}>2</span><span style={{ flex: "1", width: "1px", minHeight: "18px", background: "rgba(255,255,255,.18)" }}></span></div>
                    <div style={{ padding: "10px 0 26px", display: "flex", flexDirection: "column", gap: "6px" }}><span style={{ fontSize: "18px", fontWeight: "600" }}>Agent says it is an AI assistant</span><span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "17px", color: "#f5d77a" }}>&quot;Hi, you&apos;re speaking with the agency&apos;s AI assistant.&quot;</span></div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "50%", border: "1px solid #c9a227", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--re-serif)", fontSize: "20px" }}>3</span><span style={{ flex: "1", width: "1px", minHeight: "18px", background: "rgba(255,255,255,.18)" }}></span></div>
                    <div style={{ padding: "10px 0 26px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "18px", fontWeight: "600" }}>Answers questions, qualifies the buyer</span><span style={{ display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "12px", color: "#e2e8f0" }}><span style={{ padding: "4px 10px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.2)" }}>Budget</span><span style={{ padding: "4px 10px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.2)" }}>Area</span><span style={{ padding: "4px 10px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.2)" }}>Timeline</span><span style={{ padding: "4px 10px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.2)" }}>Financing</span></span></div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "50%", border: "1px solid #c9a227", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--re-serif)", fontSize: "20px" }}>4</span><span style={{ flex: "1", width: "1px", minHeight: "18px", background: "rgba(255,255,255,.18)" }}></span></div>
                    <div style={{ padding: "10px 0 26px", fontSize: "18px", fontWeight: "600" }}>Books a viewing or hands to a person</div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "50%", border: "1px solid #c9a227", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--re-serif)", fontSize: "20px" }}>5</span></div>
                    <div style={{ padding: "10px 0 0", display: "flex", flexDirection: "column", gap: "12px" }}><span style={{ fontSize: "18px", fontWeight: "600" }}>Summary lands with the sales team</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "14px", borderRadius: "8px", background: "#f8fafc", color: "#071528", fontSize: "13px", lineHeight: "1.45" }}><span style={{ fontSize: "10.5px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#64748b" }}>Call summary · illustrative</span><span>Buyer looking for a 2-bed. Budget, area and timeline captured. Viewing requested for Saturday morning.</span></div>
                    </div>
                  </div>
                </div>
              </div>
        
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split75)", gap: "48px min(5cqw, 60px)", alignItems: "center" }}>
                <div style={{ order: "var(--re-chat-order)", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: "100%", maxWidth: "400px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ borderRadius: "22px", overflow: "hidden", background: "#0b1f3a", border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 40px 90px rgba(0,0,0,.5)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 16px", background: "#12294a", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
                        <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#eef2f7", color: "#071528", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--re-serif)", fontSize: "16px" }}>A</span>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}><span style={{ fontSize: "14px", fontWeight: "700" }}>Your agency</span><span style={{ fontSize: "11.5px", color: "#94a3b8" }}>Replies in seconds</span></div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "18px 14px 20px", fontSize: "14px", lineHeight: "1.4" }}>
                        <div style={{ alignSelf: "flex-start", maxWidth: "80%", padding: "10px 13px", borderRadius: "14px 14px 14px 4px", background: "#16305a" }}>Hi, is the 2-bed on Park Lane still available?<span style={{ display: "block", marginTop: "4px", fontSize: "10.5px", color: "#8193a8" }}>21:47</span></div>
                        <div style={{ alignSelf: "flex-end", maxWidth: "84%", display: "flex", flexDirection: "column", gap: "8px", padding: "8px", borderRadius: "14px 14px 4px 14px", background: "#1e3a5f" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                            <div style={{ aspectRatio: "1", borderRadius: "8px", background: "#f8fafc", color: "#071528", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "2px", padding: "8px", fontSize: "11px", fontWeight: "700" }}>Floor plan<span style={{ fontWeight: "500", color: "#64748b" }}>PDF</span></div>
                            <div style={{ position: "relative", aspectRatio: "1", borderRadius: "8px", overflow: "hidden", background: "#0d2645" }}><img src={floorplanWalkthroughVideo.poster} alt="Video tour still" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /><span style={{ position: "absolute", left: "50%", top: "50%", width: "28px", height: "28px", margin: "-14px 0 0 -14px", borderRadius: "50%", background: "rgba(7,21,40,.7)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: "0", height: "0", borderLeft: "8px solid #ffffff", borderTop: "5px solid transparent", borderBottom: "5px solid transparent", marginLeft: "2px" }}></span></span></div>
                          </div>
                          <span style={{ padding: "0 5px" }}>Yes. Here is the floor plan and a video tour. When would you like to view it?<span style={{ display: "block", marginTop: "4px", fontSize: "10.5px", color: "#d5dde8" }}>21:47</span></span>
                        </div>
                        <div style={{ alignSelf: "flex-start", maxWidth: "80%", padding: "10px 13px", borderRadius: "14px 14px 14px 4px", background: "#16305a" }}>Saturday morning?<span style={{ display: "block", marginTop: "4px", fontSize: "10.5px", color: "#8193a8" }}>21:48</span></div>
                        <div style={{ alignSelf: "flex-end", maxWidth: "80%", padding: "10px 13px", borderRadius: "14px 14px 4px 14px", background: "#1e3a5f" }}>Booked for Saturday 10:00. An agent will confirm shortly.<span style={{ display: "block", marginTop: "4px", fontSize: "10.5px", color: "#d5dde8" }}>21:48</span></div>
                        <div style={{ alignSelf: "center", marginTop: "6px", padding: "6px 12px", borderRadius: "999px", background: "rgba(255,255,255,.08)", fontSize: "11.5px", color: "#cbd5e1" }}>Handed to an agent · budget, area and timeline captured</div>
                      </div>
                    </div>
                    <span style={{ fontSize: "12.5px", color: "#94a3b8", textAlign: "center" }}>Illustrative conversation</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "5px 12px", borderRadius: "999px", border: "1px solid #c9a227", color: "#e0bf5a" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c9a227" }}></span>PILOT PROGRAMME</span><span style={{ fontSize: "12px", color: "#94a3b8" }}>03 / 03</span></div>
                  <p style={{ margin: "-10px 0 0", fontSize: "13.5px", lineHeight: "1.5", color: "#f5d77a" }}>Limited pilots open now: set up on your numbers, reviewed weekly with you.</p>
                  <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(33px, 2.9cqw, 37px)", lineHeight: ".95", letterSpacing: "-.02em" }}>WhatsApp automation</h3>
                  <p style={{ margin: "0", fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(22px, 2cqw, 28px)", lineHeight: "1.2", color: "#f5d77a" }}>Instant replies where buyers already are.</p>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Replies in seconds, 24/7</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>Answers listing questions with floor plans, video tours and brochures.</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Qualifies before the agent calls</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>Budget, area and timeline, captured automatically.</span></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.14)", borderBottom: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "16px", fontWeight: "700" }}>Clean hand-off to a person</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#94a3b8" }}>The agent takes over with the full conversation in front of them.</span></div>
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-half)", gap: "28px min(5cqw, 60px)", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,.16)" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#e0bf5a" }}>Languages</span>
                  <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.5", color: "#e2e8f0", textWrap: "pretty" }}>Works in almost any language, including English, Arabic, German, Spanish and Sinhala.</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}><span style={{ padding: "6px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.28)", fontSize: "13px", fontWeight: "600", color: "#ffffff" }}>English</span><span style={{ padding: "6px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.28)", fontSize: "13px", fontWeight: "600", color: "#ffffff" }}>Arabic</span><span style={{ padding: "6px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.28)", fontSize: "13px", fontWeight: "600", color: "#ffffff" }}>German</span><span style={{ padding: "6px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.28)", fontSize: "13px", fontWeight: "600", color: "#ffffff" }}>Spanish</span><span style={{ padding: "6px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.28)", fontSize: "13px", fontWeight: "600", color: "#ffffff" }}>Sinhala</span></div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#e0bf5a" }}>Integrations</span>
                  <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.5", color: "#e2e8f0", textWrap: "pretty" }}>Plugs into the tools you already use: your CRM, website forms, WhatsApp Business and lead sources, through APIs and webhooks.</p>
                </div>
              </div>
            </div>
          </section>
        
          {/* 4 FIX 2 */}
          <section id="fix2" data-screen-label="04 Fix 2" style={{ position: "relative", background: "#eef2f7", color: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(11cqw, 88px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "min(8cqw, 96px)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#a8841a", "--d": "0ms" } as CSSProperties}>Fix 2 · 3D property production</div>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(42px, 5.2cqw, 66px)", lineHeight: ".88", letterSpacing: "-.03em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>Sell it before</span><span data-reveal="220" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "220ms" } as CSSProperties}>it is built.</span></h2>
                <p data-reveal="340" style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#334155", maxWidth: "520px", "--d": "340ms" } as CSSProperties}>Films and tours that make the listing worth calling about.</p>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 20px", paddingTop: "18px", borderTop: "1px solid rgba(7,21,40,.28)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(23px, 2.3cqw, 29px)", lineHeight: "1" }}>Delivered in days, <span style={{ fontStyle: "normal", color: "#a8841a" }}>not months.</span></span><span style={{ fontSize: "15px", color: "#334155" }}>Volume and turnaround quoted per project.</span></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split57)", alignItems: "center", gap: "36px min(5cqw, 60px)" }}>
                <div data-reveal="0" style={{ width: "100%", maxWidth: "380px", marginInline: "auto", "--d": "0ms" } as CSSProperties}>
                  <Media kind="VIDEO" {...floorplanWalkthroughVideo} ratio="9:16" desc="walkthrough with the floor plan inset" radius="4px" />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px", paddingTop: "22px", borderTop: "1px solid rgba(7,21,40,.28)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "6px 12px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#071528" }}></span>LIVE</span><span style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>From floor plans</span></div>
                    <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(27px, 2.6cqw, 33px)", lineHeight: "1", letterSpacing: "-.015em" }}>From floor plan to walkthrough, <span style={{ fontStyle: "normal" }}>before it is built.</span></h3>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#334155", textWrap: "pretty" }}>We turn the developer&apos;s floor plans into a dimension-checked 3D model, then deliver it as a walkable browser tour and as video.</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: "15px", lineHeight: "1.45" }}>
                    <span style={{ padding: "12px 0", borderTop: "1px solid rgba(7,21,40,.14)" }}><b>Built from real plans.</b> Room sizes follow the architect&apos;s dimensions.</span>
                    <span style={{ padding: "12px 0", borderTop: "1px solid rgba(7,21,40,.14)" }}><b>Walk it in the browser.</b> Buyers explore the unit on a link, no app.</span>
                    <span style={{ padding: "12px 0", borderTop: "1px solid rgba(7,21,40,.14)", borderBottom: "1px solid rgba(7,21,40,.14)" }}><b>Sell to buyers abroad.</b> Off-plan and overseas buyers see the space.</span>
                  </div>
                </div>
              </div>
              <div id="photos-to-film" style={{ display: "grid", gridTemplateColumns: "var(--re-photos-cols, var(--re-split57))", gap: "48px min(6cqw, 72px)", alignItems: "center", padding: "min(6cqw, 72px) var(--re-gx)", margin: "0 calc(-1 * var(--re-gx))", background: "#e3e9f1" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "6px 12px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#071528" }}></span>LIVE</span><span style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>From listing photos</span></div>
                  <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(35px, 3.5cqw, 45px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="0" style={{ display: "block", "--d": "0ms" } as CSSProperties}>No floor plans?</span><span data-reveal="140" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "140ms" } as CSSProperties}>Your photos will do.</span></h3>
                  <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#334155", maxWidth: "500px", textWrap: "pretty" }}>For resale homes with no 3D files, we turn a set of ordinary listing photos into one continuous walkthrough film.</p>
                  <div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: "8px 16px", fontFamily: "var(--re-serif)", lineHeight: ".9" }}><span style={{ fontSize: "clamp(53px, 4.1cqw, 53px)" }}>9</span><span style={{ fontSize: "20px", fontStyle: "normal", color: "#475569" }}>listing photos</span><span style={{ fontSize: "clamp(30px, 2.7cqw, 34px)", color: "#a8841a" }}>&rarr;</span><span style={{ fontSize: "clamp(53px, 4.1cqw, 53px)" }}>1</span><span style={{ fontSize: "20px", fontStyle: "normal", color: "#475569" }}>walkthrough film</span></div>
                  <div style={{ display: "flex", flexDirection: "column", fontSize: "15px", lineHeight: "1.45", maxWidth: "500px" }}>
                    <span style={{ padding: "11px 0", borderTop: "1px solid rgba(7,21,40,.16)" }}><b>No new shoot.</b> Starts from the photos the agent already has, no visit to the property.</span>
                    <span style={{ padding: "11px 0", borderTop: "1px solid rgba(7,21,40,.16)" }}><b>One flowing film, not a slideshow.</b> Aerial approach, entrance, then room by room.</span>
                    <span style={{ padding: "11px 0", borderTop: "1px solid rgba(7,21,40,.16)", borderBottom: "1px solid rgba(7,21,40,.16)" }}><b>Ready for portals and social.</b> Vertical and horizontal versions.</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "var(--re-half)", gap: "24px", justifyItems: "center", alignItems: "start" }}>
                  <div data-reveal="150" style={{ width: "100%", maxWidth: "460px", padding: "10px", background: "#f3f5f8", borderRadius: "6px", boxShadow: "0 40px 80px rgba(7,21,40,.35)", "--d": "150ms" } as CSSProperties}>
                    <Media kind="VIDEO" src="/media/real-estate/photos_to_film.mp4" poster="/media/real-estate/posters/photos_to_film.jpg" ratio="4:5" desc="9 listing photos become one walkthrough film" radius="2px" />
                  </div>
                  <div data-reveal="250" style={{ width: "100%", maxWidth: "460px", padding: "10px", background: "#f3f5f8", borderRadius: "6px", boxShadow: "0 40px 80px rgba(7,21,40,.35)", "--d": "250ms" } as CSSProperties}>
                    <Media kind="VIDEO" src="/newassets/Gen1 - Photos to Reel.mp4" poster="/newassets/gen1-photos-to-reel-poster.jpg" ratio="4:5" desc="Gen1 property reel made from listing photos" radius="2px" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        
          {/* SIGNATURE WIPE */}
          <section data-screen-label="04b Model to film" style={{ position: "relative", background: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(11cqw, 88px)" }}>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "min(6cqw, 72px)" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#e0bf5a" }}>3D-controlled video</span><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "6px 12px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#071528" }}></span>LIVE</span></div>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(36px, 4.5cqw, 58px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="0" style={{ display: "block", "--d": "0ms" } as CSSProperties}>The 3D model is the skeleton,</span><span data-reveal="160" style={{ display: "block", fontStyle: "normal", color: "#f5d77a", "--d": "160ms" } as CSSProperties}>AI is the skin.</span></h2>
                <p data-reveal="300" style={{ margin: "0", fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(22px, 2.2cqw, 32px)", color: "#cbd5e1", "--d": "300ms" } as CSSProperties}>Same house, same layout.</p>
              </div>
              <div style={{ padding: "12px", background: "#f3f5f8", borderRadius: "6px", boxShadow: "0 60px 120px rgba(0,0,0,.55)" }}>
                <div data-wipe="wa" role="slider" tabIndex={0} aria-label="Compare the 3D model with the photoreal film" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(wipeA.value)} onPointerDown={wipeA.down} onPointerMove={wipeA.move} onPointerUp={wipeA.up} onPointerCancel={wipeA.up} onKeyDown={wipeA.key} style={{ position: "relative", aspectRatio: "var(--re-wipe-ar)", cursor: "ew-resize", touchAction: "pan-y", userSelect: "none", overflow: "hidden", borderRadius: "2px", outline: "none" }}>
                  <Media kind="VIDEO" fill src="/newassets/Model orbit.mp4" poster="/newassets/model-orbit-poster.jpg" ratio="1:1" desc="Orbit around the 3D model of the house" style={{ position: "absolute", inset: "0" }} />
                  <div style={{ position: "absolute", inset: "0", clipPath: `inset(0 0 0 ${wipeA.pct})` }}>
                    <Media kind="VIDEO" fill {...modelToFilmVideo} ratio="1:1" desc="photoreal film of the same house" style={{ position: "absolute", inset: "0" }} />
                  </div>
                  <div style={{ position: "absolute", top: "0", bottom: "0", left: `${wipeA.pct}`, width: "2px", marginLeft: "-1px", background: "#f3f5f8", pointerEvents: "none" }}>
                    <div style={{ position: "absolute", left: "50%", top: "50%", width: "64px", height: "64px", margin: "-32px 0 0 -32px", borderRadius: "50%", background: "#c9a227", boxShadow: "0 10px 30px rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                      <span style={{ width: "0", height: "0", borderRight: "8px solid #071528", borderTop: "6px solid transparent", borderBottom: "6px solid transparent" }}></span>
                      <span style={{ width: "0", height: "0", borderLeft: "8px solid #071528", borderTop: "6px solid transparent", borderBottom: "6px solid transparent" }}></span>
                    </div>
                  </div>
                  <span style={{ position: "absolute", left: "16px", bottom: "16px", padding: "7px 12px", borderRadius: "999px", background: "rgba(7,21,40,.78)", fontSize: "12px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", pointerEvents: "none" }}>1 · The 3D model</span>
                  <span style={{ position: "absolute", right: "16px", bottom: "16px", padding: "7px 12px", borderRadius: "999px", background: "rgba(7,21,40,.78)", fontSize: "12px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", pointerEvents: "none" }}>2 · Photoreal film</span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split57)", gap: "36px min(5cqw, 60px)" }}>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#cbd5e1", textWrap: "pretty" }}>Plain AI video invents walls, windows and room sizes. We lock the geometry and camera in 3D first, so the AI only adds materials and light. Drag across the frame to compare.</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "0 28px" }}>
                  <div style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.16)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "24px", color: "#e0bf5a", lineHeight: "1" }}>1</span><span style={{ fontSize: "15px", lineHeight: "1.4" }}>3D model, SketchUp or Blender</span></div>
                  <div style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.16)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "24px", color: "#e0bf5a", lineHeight: "1" }}>2</span><span style={{ fontSize: "15px", lineHeight: "1.4" }}>Camera path planned shot by shot</span></div>
                  <div style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.16)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "24px", color: "#e0bf5a", lineHeight: "1" }}>3</span><span style={{ fontSize: "15px", lineHeight: "1.4" }}>Photoreal render</span></div>
                  <div style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.16)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "24px", color: "#e0bf5a", lineHeight: "1" }}>4</span><span style={{ fontSize: "15px", lineHeight: "1.4" }}>Changes edited, never reshot</span></div>
                </div>
              </div>
            </div>
          </section>
        
          {/* CONSTRUCTION + SCROLL SITES */}
          <section data-screen-label="04c Construction" style={{ position: "relative", background: "#eef2f7", color: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(11cqw, 88px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "min(9cqw, 108px)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split75)", gap: "56px min(6cqw, 72px)", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#a8841a" }}>Construction-site content</span><span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "6px 12px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#071528" }}></span>LIVE</span></div>
                  <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(36px, 3.8cqw, 48px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="0" style={{ display: "block", "--d": "0ms" } as CSSProperties}>Film on site today.</span><span data-reveal="160" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "160ms" } as CSSProperties}>Show the finished interior.</span></h2>
                  <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#334155", maxWidth: "520px", textWrap: "pretty" }}>Developers need marketing while the building is still a site. The agent films on location; we finish the space around them, based on the architect&apos;s design.</p>
                  <div style={{ display: "flex", flexDirection: "column", fontSize: "15px", lineHeight: "1.45", maxWidth: "520px" }}>
                    <span style={{ padding: "11px 0", borderTop: "1px solid rgba(7,21,40,.16)" }}><b>One phone video on site.</b> No camera crew, no finished property.</span>
                    <span style={{ padding: "11px 0", borderTop: "1px solid rgba(7,21,40,.16)" }}><b>Finished space added.</b> Placed from the architect&apos;s design, not invented.</span>
                    <span style={{ padding: "11px 0", borderTop: "1px solid rgba(7,21,40,.16)", borderBottom: "1px solid rgba(7,21,40,.16)" }}><b>Content months earlier.</b> Launch marketing before completion.</span>
                  </div>
                  <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.5", color: "#475569", maxWidth: "520px" }}>Spaces that are not built yet are shown as visualisations and labeled as such.</p>
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div style={{ width: "100%", maxWidth: "480px", padding: "10px", background: "#f3f5f8", borderRadius: "6px", boxShadow: "0 40px 80px rgba(7,21,40,.35)" }}>
                    <div data-wipe="wb" role="slider" tabIndex={0} aria-label="Compare the bare site with the finished visualisation" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(wipeB.value)} onPointerDown={wipeB.down} onPointerMove={wipeB.move} onPointerUp={wipeB.up} onPointerCancel={wipeB.up} onKeyDown={wipeB.key} style={{ position: "relative", aspectRatio: "290 / 472", cursor: "ew-resize", touchAction: "pan-y", userSelect: "none", overflow: "hidden", borderRadius: "2px", outline: "none" }}>
                      <Media kind="VIDEO" fill src="/media/real-estate/before_after.mp4" poster="/media/real-estate/posters/before_after.jpg" ratio="1:1" desc="bare site, then finished space" crop={cropBefore} style={{ position: "absolute", inset: "0" }} />
                      <div style={{ position: "absolute", inset: "0", clipPath: `inset(0 0 0 ${wipeB.pct})` }}>
                        <Media kind="VIDEO" fill src="/media/real-estate/before_after.mp4" poster="/media/real-estate/posters/before_after.jpg" ratio="1:1" desc="finished space (visualisation)" crop={cropAfter} style={{ position: "absolute", inset: "0" }} />
                      </div>
                      <div style={{ position: "absolute", top: "0", bottom: "0", left: `${wipeB.pct}`, width: "2px", marginLeft: "-1px", background: "#f3f5f8", pointerEvents: "none" }}>
                        <div style={{ position: "absolute", left: "50%", top: "50%", width: "54px", height: "54px", margin: "-27px 0 0 -27px", borderRadius: "50%", background: "#c9a227", boxShadow: "0 10px 30px rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                          <span style={{ width: "0", height: "0", borderRight: "7px solid #071528", borderTop: "5px solid transparent", borderBottom: "5px solid transparent" }}></span>
                          <span style={{ width: "0", height: "0", borderLeft: "7px solid #071528", borderTop: "5px solid transparent", borderBottom: "5px solid transparent" }}></span>
                        </div>
                      </div>
                      <span style={{ position: "absolute", left: "12px", top: "12px", padding: "6px 10px", borderRadius: "999px", background: "rgba(7,21,40,.78)", color: "#ffffff", fontSize: "11px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", pointerEvents: "none" }}>Site today</span>
                      <span style={{ position: "absolute", right: "12px", top: "12px", padding: "6px 10px", borderRadius: "999px", background: "rgba(7,21,40,.78)", color: "#ffffff", fontSize: "11px", fontWeight: "700", letterSpacing: ".1em", textTransform: "uppercase", pointerEvents: "none" }}>Visualisation</span>
                    </div>
                  </div>
                </div>
              </div>
        
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split57)", gap: "32px min(5cqw, 60px)", padding: "min(4.5cqw, 54px)", border: "1px solid rgba(7,21,40,.35)", borderRadius: "6px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", fontWeight: "700", letterSpacing: ".14em", padding: "5px 12px", borderRadius: "999px", border: "1px solid rgba(7,21,40,.5)", color: "#071528" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", border: "1.5px solid #071528" }}></span>ON REQUEST</span>
                  <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(27px, 2.6cqw, 33px)", lineHeight: "1", letterSpacing: "-.015em" }}>3D scroll websites</h3>
                  <p style={{ margin: "0", fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "22px", lineHeight: "1.25", color: "#a8841a" }}>Scroll-driven 3D sites, built to load fast.</p>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#334155", textWrap: "pretty" }}>A property website where scrolling moves the camera through the building. It impresses, but most examples online are too heavy for ordinary phones.</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#475569", paddingBottom: "12px" }}>Our approach</span>
                  <span style={{ padding: "13px 0", borderTop: "1px solid rgba(7,21,40,.16)", fontSize: "16px" }}>Compressed 3D models and textures</span>
                  <span style={{ padding: "13px 0", borderTop: "1px solid rgba(7,21,40,.16)", fontSize: "16px" }}>Pre-rendered video scroll on phones</span>
                  <span style={{ padding: "13px 0", borderTop: "1px solid rgba(7,21,40,.16)", fontSize: "16px" }}>Full real-time 3D on desktop only</span>
                  <span style={{ padding: "13px 0", borderTop: "1px solid rgba(7,21,40,.16)", borderBottom: "1px solid rgba(7,21,40,.16)", fontSize: "16px" }}>Tested on mid-range phones before launch</span>
                </div>
              </div>
            </div>
          </section>
        
          {/* 5 COMPARISON */}
          <section data-screen-label="05 Comparison" style={{ position: "relative", background: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(11cqw, 88px)" }}>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "min(6cqw, 72px)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#e0bf5a", "--d": "0ms" } as CSSProperties}>Why it beats a camera crew</div>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(39px, 4.5cqw, 58px)", lineHeight: ".9", letterSpacing: "-.025em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>No crew,</span><span data-reveal="200" style={{ display: "block", fontStyle: "normal", color: "#f5d77a", "--d": "200ms" } as CSSProperties}>no reshoot dates.</span></h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "grid", gridTemplateColumns: "var(--re-cmp-cols)", gap: "8px min(3cqw, 36px)", padding: "0 0 16px", fontSize: "12px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase" }}>
                  <span style={{ gridColumn: "var(--re-cmp-span)", color: "#7b8ba0", display: "var(--re-cmp-head)" }}></span>
                  <span style={{ color: "#94a3b8" }}>Traditional camera crew</span>
                  <span style={{ color: "#e0bf5a" }}>DetaLabs 3D-first production</span>
                </div>
                {cmp.map((r, i) => (<Fragment key={i}>
                  <div style={{ display: "grid", gridTemplateColumns: "var(--re-cmp-cols)", gap: "10px min(3cqw, 36px)", padding: "26px 0", borderTop: "1px solid rgba(255,255,255,.16)", alignItems: "baseline" }}>
                    <span style={{ gridColumn: "var(--re-cmp-span)", fontSize: "13px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#94a3b8" }}>{r.k}</span>
                    <span style={{ fontSize: "clamp(17px, 1.6cqw, 22px)", lineHeight: "1.35", color: "#94a3b8" }}>{r.a}</span>
                    <span style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(18px, 2.1cqw, 27px)", lineHeight: "1.1", color: "#ffffff" }}>{r.b}</span>
                  </div>
                </Fragment>))}
                <div style={{ height: "1px", background: "rgba(255,255,255,.16)" }}></div>
              </div>
              <p style={{ margin: "0", fontSize: "13px", color: "#94a3b8" }}>Turnaround depends on project size; we confirm it per project.</p>
            </div>
          </section>
        
          {/* 6 REELS */}
          <section id="social-reels" data-screen-label="06 Social reels" style={{ position: "relative", background: "#eef2f7", color: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(12cqw, 96px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#a8841a", "--d": "0ms" } as CSSProperties}>Social reels</div>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(36px, 3.7cqw, 47px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>Built for</span><span data-reveal="200" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "200ms" } as CSSProperties}>vertical social.</span></h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#334155", maxWidth: "440px", textWrap: "pretty" }}>9:16 reels for social feeds and WhatsApp. Exterior and lifestyle hero shots that make a listing stop the scroll.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", width: "100%", maxWidth: "960px", marginInline: "auto", justifyItems: "center", alignItems: "start", gap: "24px" }}>
                <div data-reveal="0" style={{ width: "100%", maxWidth: "280px", padding: "8px", borderRadius: "38px", background: "#071528", boxShadow: "0 40px 80px rgba(7,21,40,.35)", "--d": "0ms" } as CSSProperties}>
                  <div style={{ position: "relative", borderRadius: "31px", overflow: "hidden" }}>
                    <Media kind="VIDEO" src="/media/real-estate/reel_exterior.mp4" poster="/media/real-estate/posters/reel_exterior.jpg" ratio="9:16" desc="Mediterranean villa exterior" />
                    <div style={{ position: "absolute", left: "50%", top: "10px", width: "30%", height: "20px", marginLeft: "-15%", borderRadius: "999px", background: "#071528" }}></div>
                  </div>
                </div>
                <div data-reveal="160" style={{ width: "100%", maxWidth: "280px", padding: "8px", borderRadius: "38px", background: "#071528", boxShadow: "0 40px 80px rgba(7,21,40,.35)", "--d": "160ms" } as CSSProperties}>
                  <div style={{ position: "relative", borderRadius: "31px", overflow: "hidden" }}>
                    <Media kind="VIDEO" src="/media/real-estate/reel_presenter.mp4" poster="/media/real-estate/posters/reel_presenter.jpg" ratio="9:16" desc="presenter in a living room by the fireplace" />
                    <div style={{ position: "absolute", left: "50%", top: "10px", width: "30%", height: "20px", marginLeft: "-15%", borderRadius: "999px", background: "#071528" }}></div>
                  </div>
                </div>
                <div data-reveal="320" style={{ width: "100%", maxWidth: "280px", padding: "8px", borderRadius: "38px", background: "#071528", boxShadow: "0 40px 80px rgba(7,21,40,.35)", "--d": "320ms" } as CSSProperties}>
                  <div style={{ position: "relative", borderRadius: "31px", overflow: "hidden" }}>
                    <Media kind="VIDEO" src="/newassets/Canopy House - Website hero.mp4" poster="/newassets/canopy-house-poster.jpg" ratio="9:16" desc="Canopy House property reel" />
                    <div style={{ position: "absolute", left: "50%", top: "10px", width: "30%", height: "20px", marginLeft: "-15%", borderRadius: "999px", background: "#071528" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        
          {/* 7 PROOF */}
          <section id="proof" data-screen-label="07 Proof" style={{ position: "relative", background: "#071528", padding: "min(12cqw, 96px) var(--re-gx) min(11cqw, 88px)" }}>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "min(6cqw, 72px)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#e0bf5a", "--d": "0ms" } as CSSProperties}>Our proof</div>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(36px, 3.7cqw, 47px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>Already delivered.</span></h2>
              </div>
              {/* Case study in the design's "case film" slot. Facts from the Varvani partnership deck
                  (18 Nov 2026, slides 10-12) and content/stelvoice.ts; client anonymised. */}
              <div id="case-study" style={{ scrollMarginTop: "40px", display: "grid", gridTemplateColumns: "var(--re-split75)", gap: "24px min(3cqw, 36px)", alignItems: "stretch" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <Media kind="VIDEO" src="/stelvoice/stelvoice-hero.mp4" poster="/stelvoice/stelvoice-hero-poster.jpg" ratio="16:9" desc="StelVoice product video" radius="4px" />
                  <span style={{ fontSize: "12.5px", color: "#94a3b8" }}>StelVoice product video. Screens show sample data, not the client&apos;s calls.</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#e0bf5a", paddingBottom: "10px" }}>Case study · Lead and call intelligence</span>
                  <span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(26px, 2.4cqw, 34px)", lineHeight: "1.1", paddingBottom: "14px" }}>StelVoice for a Sri Lankan real estate developer</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#e0bf5a" }}>The brief</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#cbd5e1" }}>Know what happens on every sales call, not only the few a manager has time to hear.</span></div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#e0bf5a" }}>What we built</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#cbd5e1" }}>Every recorded call transcribed and scored against the team&apos;s own script and KPIs, sentiment mapped across the call, team and manager views, and coaching points for each agent. English, Sinhala and Tamil language options.</span></div>
                  <div style={{ borderBottom: "1px solid rgba(255,255,255,.14)" }}><div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.14)" }}><span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase", color: "#e0bf5a" }}>The result</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#cbd5e1" }}>In use today. A later redesign cut its running cost by about <b style={{ color: "#ffffff" }}>70%</b>.</span><span style={{ fontSize: "12px", lineHeight: "1.45", color: "#94a3b8" }}>Running-cost figure is a DetaLabs internal measurement.</span></div></div>
                  <Link href="/products/stelvoice" style={{ alignSelf: "flex-start", marginTop: "18px", fontSize: "15px", fontWeight: "600", padding: "12px 22px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.5)" }}>Explore StelVoice &rarr;</Link>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-half)", gap: "0 min(5cqw, 60px)" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "min(3cqw, 36px) 0", borderTop: "1px solid rgba(255,255,255,.18)" }}>
                  <span data-count="150" data-suffix="+" style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(72px, 6.1cqw, 78px)", lineHeight: ".82", letterSpacing: "-.04em" }}>150+</span>
                  <span style={{ fontSize: "18px", lineHeight: "1.45", color: "#cbd5e1" }}>AI property-tour videos for a Dubai client</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "min(3cqw, 36px) 0", borderTop: "1px solid rgba(255,255,255,.18)" }}>
                  <span data-count="5000" data-suffix="+" style={{ fontFamily: "var(--re-serif)", fontSize: "clamp(72px, 6.1cqw, 78px)", lineHeight: ".82", letterSpacing: "-.04em" }}>5,000+</span>
                  <span style={{ fontSize: "18px", lineHeight: "1.45", color: "#cbd5e1" }}>production images</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "min(3cqw, 36px) 0", borderTop: "1px solid rgba(255,255,255,.18)" }}>
                  <span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(33px, 3.1cqw, 40px)", lineHeight: ".95", color: "#f5d77a" }}>Campaign visuals</span>
                  <span style={{ fontSize: "18px", lineHeight: "1.45", color: "#cbd5e1" }}>for leading fashion brands</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "min(3cqw, 36px) 0", borderTop: "1px solid rgba(255,255,255,.18)" }}>
                  <span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(33px, 3.1cqw, 40px)", lineHeight: ".95", color: "#f5d77a" }}>StelVoice</span>
                  <span style={{ fontSize: "18px", lineHeight: "1.45", color: "#cbd5e1" }}>built for a Sri Lankan real estate developer</span>
                </div>
              </div>
              {/* Client testimonials: hidden until approved quotes exist (design placeholders are not published). */}
            </div>
          </section>
        
          {/* 8 RULES */}
          <section data-screen-label="08 Your market's rules" style={{ position: "relative", background: "#eef2f7", color: "#071528", padding: "min(11cqw, 88px) var(--re-gx) min(9cqw, 72px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "min(5cqw, 60px)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "var(--re-split57)", gap: "24px min(5cqw, 60px)", alignItems: "end" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(35px, 3.5cqw, 45px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="0" style={{ display: "block", "--d": "0ms" } as CSSProperties}>Set up for</span><span data-reveal="140" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "140ms" } as CSSProperties}>your market&apos;s rules.</span></h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#334155", maxWidth: "460px" }}>How our voice and messaging systems work with your buyers.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "0 28px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px 0", borderTop: "1px solid rgba(7,21,40,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "28px", color: "#a8841a" }}>01</span><span style={{ fontSize: "19px", fontWeight: "700" }}>AI says it is an AI</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#334155" }}>The agent says so at the start of every call.</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px 0", borderTop: "1px solid rgba(7,21,40,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "28px", color: "#a8841a" }}>02</span><span style={{ fontSize: "19px", fontWeight: "700" }}>Recording notice and consent</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#334155" }}>Callers are told the call is recorded, and consent is captured.</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px 0", borderTop: "1px solid rgba(7,21,40,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "28px", color: "#a8841a" }}>03</span><span style={{ fontSize: "19px", fontWeight: "700" }}>Hosting region per client</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#334155" }}>Data is hosted in the region chosen for each client.</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px 0", borderTop: "1px solid rgba(7,21,40,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "28px", color: "#a8841a" }}>04</span><span style={{ fontSize: "19px", fontWeight: "700" }}>Signed data processing agreement</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#334155" }}>In place before launch.</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px 0", borderTop: "1px solid rgba(7,21,40,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "28px", color: "#a8841a" }}>05</span><span style={{ fontSize: "19px", fontWeight: "700" }}>Local legal check</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#334155" }}>The setup is checked against local rules before going live.</span></div>
              </div>
              <p style={{ margin: "0", fontSize: "12.5px", color: "#475569" }}>General information, not legal advice.</p>
            </div>
          </section>
        
          {/* 10 WE ALSO BUILD */}
          <section data-screen-label="10 We also build" style={{ position: "relative", background: "#dde5ef", color: "#071528", padding: "min(5cqw, 60px) var(--re-gx)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px min(4cqw, 48px)", alignItems: "baseline" }}>
              <span style={{ fontFamily: "var(--re-serif)", fontStyle: "normal", fontSize: "clamp(21px, 2.1cqw, 27px)" }}>We also build</span>
              <span style={{ fontSize: "16px", lineHeight: "1.5", paddingTop: "12px", borderTop: "1px solid rgba(7,21,40,.3)" }}>Accurate product video and AI model personas for leading fashion brands</span>
              <span style={{ fontSize: "16px", lineHeight: "1.5", paddingTop: "12px", borderTop: "1px solid rgba(7,21,40,.3)" }}>Inbox automation for brands</span>
              <span style={{ fontSize: "16px", lineHeight: "1.5", paddingTop: "12px", borderTop: "1px solid rgba(7,21,40,.3)" }}>Custom AI</span>
            </div>
          </section>
        
          {/* JOURNAL */}
          {posts.length > 0 && (<section id="journal" data-screen-label="10b Journal" style={{ position: "relative", background: "#eef2f7", color: "#071528", padding: "min(10cqw, 80px) var(--re-gx) min(10cqw, 80px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "min(5cqw, 60px)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div data-reveal="0" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".2em", textTransform: "uppercase", color: "#a8841a", "--d": "0ms" } as CSSProperties}>Journal</div>
                  <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(35px, 3.5cqw, 45px)", lineHeight: ".92", letterSpacing: "-.025em" }}><span data-reveal="80" style={{ display: "block", "--d": "80ms" } as CSSProperties}>Notes on leads,</span><span data-reveal="200" style={{ display: "block", fontStyle: "normal", color: "#a8841a", "--d": "200ms" } as CSSProperties}>3D and selling off-plan.</span></h2>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <Link href="/blog" style={{ whiteSpace: "nowrap", fontSize: "15px", fontWeight: "700", padding: "14px 24px", borderRadius: "999px", background: "#071528", color: "#ffffff" }}>All articles</Link>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px min(2.4cqw, 29px)", alignItems: "stretch" }}>
                {posts.map((p, i) => (
                  <article key={p.id} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <Link href={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true" style={{ display: "block" }}>
                      <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10", background: "#0d2645", overflow: "hidden", borderRadius: "4px" }}>
                        {p.image && <img src={p.image} alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
                      </div>
                    </Link>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", fontSize: "11.5px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#475569" }}>{p.category && <span style={{ whiteSpace: "nowrap", color: "#a8841a" }}>{p.category}</span>}<time dateTime={p.dateTime} style={{ whiteSpace: "nowrap" }}>{p.date}</time></div>
                    <h3 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: i === 0 ? "var(--re-post-lead)" : "clamp(24px, 2cqw, 30px)", lineHeight: "1.08", letterSpacing: "-.01em", textWrap: "balance" }}><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginTop: "auto", paddingTop: "14px", borderTop: "1px solid rgba(7,21,40,.2)", fontSize: "14px", fontWeight: "600" }}><Link href={`/blog/${p.slug}`}>Read article &rarr;</Link></div>
                  </article>
                ))}
              </div>
            </div>
          </section>)}
        
          {/* 11 FINAL CTA */}
          <section id="cta" data-screen-label="11 Final CTA" style={{ position: "relative", minHeight: "var(--re-cta-h)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "min(14cqw, 112px) var(--re-gx) min(10cqw, 80px)", overflow: "hidden", background: "#071528" }}>
            <Media kind="VIDEO" fill src="/newassets/Solana-walkthrough-1080p.mp4" poster="/newassets/solana-walkthrough-poster.jpg" ratio="16:9" desc="Solana property walkthrough, background" style={{ position: "absolute", inset: "0" }} />
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "linear-gradient(180deg, rgba(7,21,40,.9) 0%, rgba(7,21,40,.72) 50%, rgba(7,21,40,.96) 100%)" }}></div>
            <div style={{ position: "absolute", inset: "0", pointerEvents: "none", backgroundImage: "var(--re-grain)" }}></div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "min(5cqw, 60px)" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--re-serif)", fontWeight: "400", fontSize: "clamp(39px, 4.8cqw, 62px)", lineHeight: ".9", letterSpacing: "-.025em" }}><span data-reveal="0" style={{ display: "block", "--d": "0ms" } as CSSProperties}>Send us one listing.</span><span data-reveal="160" style={{ display: "block", fontStyle: "normal", color: "#f5d77a", "--d": "160ms" } as CSSProperties}>See it as a film.</span></h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px min(3cqw, 36px)", width: "100%", maxWidth: "1080px", textAlign: "left" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "18px", borderTop: "1px solid rgba(255,255,255,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "30px", color: "#e0bf5a" }}>01</span><span style={{ fontSize: "17px", lineHeight: "1.45" }}>Pick one listing</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "18px", borderTop: "1px solid rgba(255,255,255,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "30px", color: "#e0bf5a" }}>02</span><span style={{ fontSize: "17px", lineHeight: "1.45" }}>We build a demo in your brand within 5 days</span></div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "18px", borderTop: "1px solid rgba(255,255,255,.3)" }}><span style={{ fontFamily: "var(--re-serif)", fontSize: "30px", color: "#e0bf5a" }}>03</span><span style={{ fontSize: "17px", lineHeight: "1.45" }}>Then a monthly service sized to you</span></div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
                <Link href="/contact" style={{ fontSize: "16px", fontWeight: "700", padding: "18px 32px", borderRadius: "999px", background: "#c9a227", color: "#071528" }}>Book a demo</Link>
                <a href="https://wa.me/94741957668" style={{ fontSize: "16px", fontWeight: "600", padding: "18px 28px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.5)" }}>WhatsApp +94 74 195 7668</a>
                <a href="mailto:info@detalabsai.com" style={{ fontSize: "16px", fontWeight: "600", padding: "18px 28px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.5)" }}>info@detalabsai.com</a>
              </div>
            </div>
          </section>
        
      </div>
    </div>
  );
}
