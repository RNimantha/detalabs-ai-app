import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Noto_Sans_Sinhala } from "next/font/google";
import { pageMetadata } from "@/lib/seo";
import { exora } from "@/content/exora";
import "./exora.css";

// Ported from ~/Desktop/Exora-product-page/exora-ai.html (product team copy, 29 Nov 2026).
const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata(exora.name, exora.description, exora.path),
  title: { absolute: "Exora AI | AI exam paper studio for Sri Lankan A/L teachers | DetaLabs AI" },
};

const Star = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l1.9 5.8L20 10l-5 3.6L16.5 20 12 16.5 7.5 20 9 13.6 4 10l6.1-1.2z" />
  </svg>
);
const FileDown = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M12 18v-6M9 15l3 3 3-3" />
  </svg>
);
const Printer = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="7" rx="1" />
  </svg>
);

function Frame({ src, width, height, alt, priority = false }: { src: string; width: number; height: number; alt: string; priority?: boolean }) {
  return (
    <div className="ex-frame">
      <div className="ex-frame-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Image src={src} width={width} height={height} alt={alt} priority={priority} sizes="(max-width: 980px) 100vw, 640px" />
    </div>
  );
}

const features = [
  {
    kicker: "AI Question Studio",
    title: "Describe the question. Get it in Sinhala, with the answer and the marks.",
    text: "Write instructions the way you speak to a colleague: in English, Singlish or Sinhala. Exora AI produces Sinhala questions that follow your topic, type, difficulty and marks.",
    ticks: [
      ["Answers, explanations and marking schemes", " come with every question."],
      ["Diagrams and graphs", " can be generated with the question."],
      ["Saved automatically", " to your Question Bank as drafts. Nothing is final until you approve it."],
      ["Real-world context", ": turn current events into physics scenarios, with sources kept and invented values clearly labelled."],
    ],
    example: "Newton ge niyama walin prashnayak hadanna",
    image: { src: "/exora/ai-question-studio.webp", width: 1600, height: 636, alt: "AI Question Studio with generation settings and a generated Sinhala structured question with a force diagram" },
  },
  {
    kicker: "Import past papers",
    title: "Turn scanned past papers into a searchable question bank, diagrams included.",
    text: "Upload a PDF, a Word file or a photo. Exora AI reads each page, including scanned Sinhala, and lays every extracted question beside the original page for you to check.",
    ticks: [
      ["Diagrams and graphs are detected", " and attached to their question. Remove one, or draw a box to add one."],
      ["Import all as drafts", ": the AI drafts each answer and marking scheme without changing the question."],
      ["Past-paper tags", " record the year, paper and question number."],
      ["Uncertain text is flagged", " so you know exactly where to look."],
    ],
    image: { src: "/exora/import-past-papers.webp", width: 1600, height: 1133, alt: "Import review: original paper page on the left with a detected incline diagram, extracted Sinhala MCQ with its figure on the right" },
  },
  {
    kicker: "Question Bank",
    title: "One private bank for every question you write, generate or import.",
    text: "Search and filter by topic, type, difficulty, marks, source and past-paper year. Reuse any approved question in a new paper instantly, with no AI involved.",
    ticks: [
      ["Every edit is a new version.", " Restore earlier ones anytime; papers keep the exact version they used."],
      ["Targeted AI revisions", ", such as “make this harder”, shown side by side for you to accept or reject."],
      ["Activity history", " shows who approved, edited or exported each question."],
    ],
    image: { src: "/exora/question-bank.webp", width: 1600, height: 1133, alt: "Question Bank with a Sinhala structured question open, showing its inclined-plane diagram" },
  },
  {
    kicker: "Paper Builder & print",
    title: "Assemble, reorder and print a professional paper in one place.",
    text: "Pick questions from your bank, arrange them into sections and let Exora AI keep numbering, marks and totals right.",
    ticks: [
      ["Drag to reorder.", " Numbering and the marking scheme update automatically."],
      ["Templates and branding", " for your institute’s header, fonts and layout."],
      ["Student paper and marking scheme", " from the same source, so they always match."],
      ["Export to PDF and Word", ", or print straight from the browser."],
    ],
    image: { src: "/exora/paper-builder.webp", width: 1600, height: 1133, alt: "Paper Builder with a question library, an A4 Sinhala paper preview and an AI assistant panel" },
  },
] as const;

const faqs = [
  ["Which subjects and levels does Exora AI support?", "We are starting with Advanced Level Physics in the Sinhala medium. Exora AI is built on subject profiles, so more subjects can follow without changing how you work."],
  ["Can I give instructions in English or Singlish?", "Yes. Write in English, Singlish (romanized Sinhala), Sinhala or a mix. The questions, answers and marking schemes come out in Sinhala."],
  ["Does the AI replace the teacher?", "No. Exora AI drafts and you decide. Every generated or imported question is saved as a draft until you review and approve it, and AI revisions are shown side by side for you to accept or reject."],
  ["Can I import my old papers, including scanned ones?", "Yes. Upload PDF, Word (.docx), JPG or PNG files. Scanned pages are read with Sinhala OCR, questions are split out with their diagrams, and you check each one against the original page before it enters your bank."],
  ["What can I export?", "A student paper and a separate marking scheme, as PDF or Word, or printed directly from the browser with your institute’s header."],
  ["Is my content private?", "Your uploads, questions and papers live in your institute’s private workspace and are never visible to other workspaces. Exora AI does not need any student data."],
] as const;

export default function ExoraPage() {
  return (
    <div className={`exora ${sinhala.variable}`}>
      {/* Hero */}
      <header className="ex-hero" id="top">
        <div className="ex-wrap ex-hero-grid">
          <div>
            <span className="ex-eyebrow">
              <span className="ex-dot" aria-hidden="true" />
              Now available for A/L Physics pilot institutes
            </span>
            <h1>
              Create better exam papers <span>in Sinhala</span>, in minutes.
            </h1>
            <p className="ex-lead">
              Exora AI is the exam paper studio for Sri Lankan A/L teachers. Describe what you need in English, Singlish or Sinhala, reuse your past papers, and print a polished student paper with its marking scheme. You approve every question.
            </p>
            <div className="ex-hero-ctas">
              <Link className="ex-btn ex-btn-light" href="/contact">
                Book a demo
              </Link>
              <a className="ex-btn ex-btn-ghost" href="#features">
                See how it works →
              </a>
            </div>
            <div className="ex-chips">
              <span className="ex-chip">Sinhala questions, answers &amp; marking schemes</span>
              <span className="ex-chip">Diagrams &amp; graphs</span>
              <span className="ex-chip">PDF &amp; Word export</span>
            </div>
          </div>
          <div className="ex-hero-shot">
            <Frame src="/exora/print-preview.webp" width={1600} height={1000} priority alt="Exora AI print preview showing a Sinhala Grade 13 Physics term test with MCQs and a velocity-time graph" />
            <div className="ex-prompt-card">
              <b>Ask in your own words</b>
              <span className="ex-si">Newton ge niyama walin MCQ 5k hadanna</span>
              <div className="ex-arrow">↓ Exora AI</div>
              <span className="ex-si" lang="si">නිව්ටන්ගේ නියම ඇසුරෙන් බහුවරණ ප්‍රශ්න 5ක්, පිළිතුරු සහ ලකුණු දීමේ පටිපාටිය සමඟ</span>
            </div>
          </div>
        </div>
      </header>

      {/* Trust strip */}
      <div className="ex-trust">
        <div className="ex-wrap">
          <p>Built for Sri Lankan classrooms</p>
          <div className="ex-trust-row">
            <span>Sinhala-medium A/L</span>
            <span>English, Singlish or Sinhala instructions</span>
            <span>Teacher approves every question</span>
            <span>Private workspace for your institute</span>
          </div>
        </div>
      </div>

      {/* Problems → outcomes */}
      <section className="ex-section">
        <div className="ex-wrap">
          <div className="ex-section-head">
            <span className="ex-kicker">Why Exora AI</span>
            <h2>Spend your time teaching, not typing papers</h2>
            <p>Setting a good paper takes evenings of typing Sinhala, redrawing diagrams and writing marking schemes. Exora AI does the heavy lifting and leaves the judgement to you.</p>
          </div>
          <div className="ex-cards-3">
            <div className="ex-card">
              <div className="ex-icon"><Star /></div>
              <div className="ex-before">Typing every question by hand</div>
              <h3>Questions drafted for you</h3>
              <p>Ask for “5 MCQs on Newton’s laws, medium difficulty” and get Sinhala questions with answers, explanations and marking schemes, saved as drafts for review.</p>
            </div>
            <div className="ex-card">
              <div className="ex-icon"><FileDown /></div>
              <div className="ex-before">Past papers locked in PDFs</div>
              <h3>Past papers become reusable</h3>
              <p>Upload scanned or typed papers. Exora AI reads them page by page, splits out each question with its diagram, and tags it by year, paper and question number.</p>
            </div>
            <div className="ex-card">
              <div className="ex-icon"><Printer /></div>
              <div className="ex-before">Marking schemes written separately</div>
              <h3>Paper and scheme together</h3>
              <p>Build the paper from your bank, then print the student copy and the marking scheme from the same source, always matching, with your institute’s header.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="ex-section ex-soft" id="features">
        <div className="ex-wrap">
          <div className="ex-section-head">
            <span className="ex-kicker">Features</span>
            <h2>Everything you need, from first idea to printed paper</h2>
            <p>Four connected tools that share one private question bank.</p>
          </div>
          {features.map((feature, index) => (
            <div className={`ex-feature${index % 2 ? " ex-flip" : ""}`} key={feature.kicker}>
              <div className="ex-feature-text">
                <span className="ex-kicker">{feature.kicker}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <ul className="ex-ticks">
                  {feature.ticks.map(([bold, rest]) => (
                    <li key={bold}>
                      <span>
                        <b>{bold}</b>
                        {rest}
                      </span>
                    </li>
                  ))}
                </ul>
                {"example" in feature && (
                  <div className="ex-example">
                    Try: <code className="ex-si">{feature.example}</code>
                  </div>
                )}
              </div>
              <Frame {...feature.image} />
            </div>
          ))}
        </div>
      </section>

      {/* Sinhala showcase */}
      <section className="ex-section">
        <div className="ex-wrap ex-sinhala">
          <div>
            <span className="ex-kicker">Made for Sinhala medium</span>
            <h2>Real Sinhala, the way students read it in the exam hall</h2>
            <p style={{ color: "var(--ink-2)", fontSize: "17px" }}>
              Questions are written in proper Sinhala Unicode, keeping the SI units, symbols and equations Physics needs. Ask in whichever language is quickest for you; the paper comes out in Sinhala.
            </p>
            <ul className="ex-ticks" style={{ marginTop: "18px" }}>
              <li>
                <span>
                  Correct conjuncts and vowel signs such as <span className="ex-si" lang="si">ශ්‍රී, ප්‍ර, ත්‍රි</span>
                </span>
              </li>
              <li>
                <span>
                  Mixed text such as <span className="ex-si">5 kg</span>, 10 m/s², F = ma and v² = u² + 2as
                </span>
              </li>
              <li>
                <span>Five-option MCQs, structured and essay questions</span>
              </li>
            </ul>
          </div>
          <div className="ex-paper" role="figure" aria-label="Sample Sinhala question" lang="si">
            <span className="ex-tag" lang="en">MCQ · Mechanics · 1 mark</span>
            <p className="ex-q">1. ශ්‍රී ලංකාවේ ගුරුත්වාකර්ෂණය නිසා ඇතිවන ත්වරණය 9.8 m s⁻² ලෙස සලකන්න. 5 kg ස්කන්ධයක් මත ක්‍රියාකරන බර කුමක්ද?</p>
            <ol>
              <li>(1) 49 N</li>
              <li>(2) 9.8 N</li>
              <li>(3) 5 N</li>
              <li>(4) 0.49 N</li>
              <li>(5) 98 N</li>
            </ol>
            <div className="ex-scheme" lang="en">
              <b>Marking scheme:</b> (1) 49 N, since W = mg = 5 × 9.8
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="ex-section ex-soft" id="how">
        <div className="ex-wrap">
          <div className="ex-section-head">
            <span className="ex-kicker">How it works</span>
            <h2>From blank page to printed paper in four steps</h2>
          </div>
          <ol className="ex-steps">
            <li className="ex-step"><h4>Bring your material</h4><p>Upload past papers, notes and syllabi into your private workspace.</p></li>
            <li className="ex-step"><h4>Create questions</h4><p>Generate new ones in the Studio or import them from past papers.</p></li>
            <li className="ex-step"><h4>Review and approve</h4><p>Check each question, answer and figure. Edit directly or ask the AI for a change.</p></li>
            <li className="ex-step"><h4>Build and print</h4><p>Assemble the paper, then export the student copy and marking scheme.</p></li>
          </ol>
        </div>
      </section>

      {/* Privacy & control */}
      <section className="ex-section ex-privacy" id="privacy">
        <div className="ex-wrap">
          <div className="ex-section-head">
            <span className="ex-kicker">Privacy &amp; control</span>
            <h2>Your papers stay yours</h2>
            <p>Exora AI is built around the teacher. The AI proposes; you decide.</p>
          </div>
          <div className="ex-grid-4">
            <div className="ex-mini"><h4>Teacher-approved</h4><p>Nothing reaches a final paper until you approve it. The AI never silently changes approved questions.</p></div>
            <div className="ex-mini"><h4>Private workspaces</h4><p>Each institute’s questions, uploads and papers are isolated and checked on every request.</p></div>
            <div className="ex-mini"><h4>Full history</h4><p>Every version is kept, finalized papers never change, and activity shows who did what.</p></div>
            <div className="ex-mini"><h4>No student data</h4><p>Exora AI is for teachers. It needs no student accounts or student records.</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ex-section" id="faq">
        <div className="ex-wrap">
          <div className="ex-section-head">
            <span className="ex-kicker">FAQ</span>
            <h2>Questions teachers ask us</h2>
          </div>
          <div className="ex-faq">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <div className="ex-cta" id="contact">
        <div className="ex-wrap">
          <div className="ex-cta-box">
            <h2>Ready to set your next paper with Exora AI?</h2>
            <p>Join the A/L Physics pilot. We’ll set up your workspace, import a few of your past papers and walk your team through building a first paper.</p>
            <div className="ex-hero-ctas">
              <Link className="ex-btn ex-btn-light" href="/contact">
                Book a demo
              </Link>
              <a className="ex-btn ex-btn-ghost" href={exora.signInUrl}>
                Sign in to Exora AI
              </a>
            </div>
            <p className="ex-product-of">Exora AI is a product of DetaLabs AI.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
