import { useEffect, useRef, useState, type ReactNode } from "react";
import { CERTIFICATE_DATA_URI } from "./certificate-data";

const EMAIL = "aryanvarma292@gmail.com";
const GITHUB = "https://github.com/Aryan-Explore";
const LINKEDIN = "https://www.linkedin.com/in/aryan--varma/";

function Logo({
  size,
  bob = 6,
  className = "",
}: {
  size: number;
  bob?: number;
  className?: string;
}) {
  return (
    <img
      src="/pixel-character.png"
      alt="Aryan Varma pixel-art logo"
      width={size}
      height={size}
      className={`pixel-logo bouncing ${className}`}
      style={{ width: size, height: size, ["--bob" as string]: `${bob}px` }}
    />
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SectionHead({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <p className="eyebrow">
        {index} · {label}
      </p>
      <h2 className="mt-5 text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
        {children}
      </h2>
    </Reveal>
  );
}

function ExtLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`u-link mono text-[0.72rem] tracking-[0.14em] uppercase ${className}`}
      style={{ color: "var(--cream)" }}
    >
      {children} ↗
    </a>
  );
}

function Meta({ items }: { items: string[] }) {
  return (
    <p className="mono mt-6 text-[0.7rem] leading-relaxed tracking-[0.14em] uppercase" style={{ color: "var(--taupe-dim)" }}>
      {items.join("  ·  ")}
    </p>
  );
}

const CATEGORIES = [
  { name: "Notes", note: "Lecture notes, organised by subject" },
  { name: "Assignments", note: "Shared coursework and references" },
  { name: "Projects", note: "Student projects worth learning from" },
  { name: "PYQs", note: "Previous-year questions, before the exam does" },
];

export default function Portfolio() {
  const [intro, setIntro] = useState<"show" | "leaving" | "gone">("show");
  const [category, setCategory] = useState<string>("All");
  const [allowed, setAllowed] = useState(false);
  const [awake, setAwake] = useState(false);
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("av-intro-seen") === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setIntro("gone");
      return;
    }
    const t = window.setTimeout(() => dismissIntro(), 1150);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function dismissIntro() {
    try {
      sessionStorage.setItem("av-intro-seen", "1");
    } catch {
      /* private mode */
    }
    setIntro((s) => (s === "gone" ? s : "leaving"));
    window.setTimeout(() => setIntro("gone"), 380);
  }

  useEffect(() => {
    if (intro !== "show") return;
    const onKey = () => dismissIntro();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intro]);

  useEffect(() => {
    if (!certOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certOpen]);

  useEffect(() => {
    if (!awake) return;
    const t = window.setTimeout(() => setAwake(false), 6000);
    return () => window.clearTimeout(t);
  }, [awake]);

  const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12";

  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)" }}>
      <noscript>
        <style>{`.intro-overlay{display:none}`}</style>
      </noscript>

      {intro !== "gone" && (
        <button
          type="button"
          aria-label="Skip intro"
          onClick={dismissIntro}
          className={`intro-overlay fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-7 ${intro === "leaving" ? "intro-leaving" : ""}`}
          style={{ background: "var(--bg)" }}
        >
          <span className="eyebrow intro-hello" style={{ letterSpacing: "0.5em" }}>
            Hello
          </span>
          <Logo size={112} bob={14} />
        </button>
      )}

      {/* Nav */}
      <header
        className="fixed inset-x-0 top-0 z-50 border-b"
        style={{ borderColor: "var(--line)", background: "rgba(10,9,8,0.82)" }}
      >
        <div className={`${wrap} flex h-16 items-center justify-between gap-3`}>
          <a href="#top" className="flex items-center gap-3" aria-label="Aryan Varma — home">
            <Logo size={34} bob={4} />
            <span className="hidden text-[0.95rem] font-semibold tracking-[-0.01em] min-[420px]:block">
              Aryan Varma
            </span>
          </a>
          <nav aria-label="Primary" className="mono flex items-center gap-3 text-[0.68rem] tracking-[0.14em] uppercase sm:gap-7 sm:text-[0.72rem]">
            <a className="u-link py-2" href="#work">Work</a>
            <a className="u-link py-2" href="#about">About</a>
            <a className="u-link py-2" href="#experience">Experience</a>
            <a className="u-link py-2" href="#contact">Contact</a>
            <a
              className="u-link py-2"
              style={{ color: "var(--cream)" }}
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className={`${wrap} flex min-h-svh flex-col justify-end pt-32 pb-10`}>
          <Reveal>
            <p className="eyebrow">01 · Aryan Varma — Bhubaneswar, India</p>
            <h1 className="mt-6 text-[clamp(3.4rem,11vw,9rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
              Aryan <span className="serif-i font-medium">Varma</span>
            </h1>
            <p className="mt-7 max-w-3xl text-[clamp(1.35rem,3.4vw,2.2rem)] leading-snug font-medium tracking-[-0.02em]">
              Software developer building <span className="serif-i" style={{ color: "var(--cream)" }}>precise</span> web
              and native products.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-6 lg:col-span-5">
              <p className="text-base leading-relaxed" style={{ color: "var(--taupe)" }}>
                CSE undergrad at ITER, Siksha &rsquo;O&rsquo; Anusandhan University. I ship
                interfaces people actually enjoy using — a resource platform for students, a
                peer-to-peer campus app, a voice assistant for my own Mac — and I&rsquo;m expanding
                into full-stack and AI-assisted engineering.
              </p>
              <p className="mono mt-6 flex items-center gap-2.5 text-[0.72rem] tracking-[0.14em] uppercase" style={{ color: "var(--ink-dim)" }}>
                <span className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--cream)" }} aria-hidden="true" />
                Open to internships &amp; collaborations
              </p>
            </Reveal>
            <Reveal className="md:col-span-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
                  style={{ borderColor: "var(--line-strong)", color: "var(--ink)" }}
                >
                  View work <span aria-hidden="true">↓</span>
                </a>
                <a href="#contact" className="u-link text-sm font-medium">
                  Get in touch
                </a>
              </div>
              <div className="mono mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[0.72rem] tracking-[0.14em] uppercase md:justify-end" style={{ color: "var(--taupe)" }}>
                <a className="u-link py-1" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a className="u-link py-1" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a className="u-link py-1" href={`mailto:${EMAIL}`}>Email ↗</a>
              </div>
            </Reveal>
          </div>

          <div
            className="mono mt-16 grid grid-cols-2 gap-4 border-t pt-5 text-[0.68rem] tracking-[0.16em] uppercase sm:grid-cols-4"
            style={{ borderColor: "var(--line)", color: "var(--taupe-dim)" }}
          >
            <span>Based in — Bhubaneswar</span>
            <span>Focus — Web · Native · AI</span>
            <span className="hidden sm:block">Studying — B.Tech CSE, ITER</span>
            <span className="text-right sm:text-left">Status — Open to work</span>
          </div>
        </section>

        {/* Work */}
        <section id="work" className={`${wrap} py-24 sm:py-32`}>
          <SectionHead index="02" label="Selected Work">
            Things I&rsquo;ve <span className="serif-i">built</span>
          </SectionHead>

          {/* Brain Bin — first, largest */}
          <article className="mt-16 border-t pt-12 sm:mt-20" style={{ borderColor: "var(--line)" }}>
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="eyebrow">01 — Native Mac App · v1.0</p>
                  <h3 className="mt-4 text-[clamp(2.6rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.035em]">
                    Brain <span className="serif-i">Bin</span>
                  </h3>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                    A native macOS app for notes, assignments, projects and PYQs — one calm
                    library on your own Mac instead of forty scattered chats and drives.
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed" style={{ color: "var(--taupe)" }}>
                    Drag files in and Brain Bin copies them into its own storage, organised by
                    category, subject, year and semester, with search and Quick Look preview.
                    No terminal, no server, no account — it opens from Applications and works
                    offline. It began as a web platform; the Mac app is the current version,
                    and both live in the same repository.
                  </p>
                  <Meta items={["Swift · SwiftUI", "macOS", "Local-First", "Offline"]} />
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <ExtLink href="https://github.com/Aryan-Explore/BRAIN-BIN">GitHub repository</ExtLink>
                    <ExtLink href="https://github.com/Aryan-Explore/BRAIN-BIN/tree/main/macos">Mac app source</ExtLink>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="border p-6 sm:p-8" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
                    <p className="eyebrow">Browse the index</p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Filter categories">
                      {["All", ...CATEGORIES.map((c) => c.name)].map((name) => (
                        <button
                          key={name}
                          type="button"
                          aria-pressed={category === name}
                          onClick={() => setCategory(name)}
                          className="mono cursor-pointer py-1.5 text-[0.72rem] tracking-[0.14em] uppercase transition-colors"
                          style={{ color: category === name ? "var(--cream)" : "var(--taupe)" }}
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                    <ul className="mt-4">
                      {CATEGORIES.map((c) => {
                        const active = category === "All" || category === c.name;
                        return (
                          <li
                            key={c.name}
                            className={`cat-row flex items-baseline justify-between gap-4 border-t py-4 ${active ? "" : "cat-dim"} ${category === c.name ? "cat-active" : ""}`}
                            style={{ borderColor: "var(--line)" }}
                          >
                            <span className="text-lg font-medium tracking-[-0.01em]">{c.name}</span>
                            <span className="text-right text-sm" style={{ color: "var(--taupe)" }}>{c.note}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </article>

          {/* CampusPro */}
          <article className="mt-20 border-t pt-12" style={{ borderColor: "var(--line)" }}>
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5 lg:order-2">
                  <div className="border p-6 sm:p-8" style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}>
                    <p className="eyebrow">The Allow gate</p>
                    <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                      <div className="text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border text-lg" style={{ borderColor: "var(--line-strong)" }}>A</div>
                        <p className="mono mt-2 text-[0.62rem] tracking-[0.14em] uppercase" style={{ color: "var(--taupe-dim)" }}>Peer</p>
                      </div>
                      <div className="gate-line h-px flex-1" style={{ background: allowed ? "var(--cream)" : "var(--line-strong)" }} />
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm transition-colors duration-500"
                        style={{
                          borderColor: allowed ? "var(--cream)" : "var(--line-strong)",
                          color: allowed ? "var(--cream)" : "var(--taupe)",
                        }}
                      >
                        {allowed ? "✓" : "·"}
                      </div>
                      <div className="gate-line h-px flex-1" style={{ background: allowed ? "var(--cream)" : "var(--line-strong)" }} />
                      <div className="text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border text-lg" style={{ borderColor: "var(--line-strong)" }}>B</div>
                        <p className="mono mt-2 text-[0.62rem] tracking-[0.14em] uppercase" style={{ color: "var(--taupe-dim)" }}>Owner</p>
                      </div>
                    </div>
                    <p className="mono mt-8 min-h-10 text-[0.72rem] leading-relaxed tracking-[0.1em] uppercase" style={{ color: allowed ? "var(--cream)" : "var(--taupe)" }} role="status">
                      {allowed
                        ? "Peer allowed · SHA-256 verified · Library file transferred"
                        : "Waiting — nothing is shared until the owner allows it"}
                    </p>
                    <button
                      type="button"
                      aria-pressed={allowed}
                      onClick={() => setAllowed((v) => !v)}
                      className="mt-4 cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
                      style={{ borderColor: "var(--line-strong)" }}
                    >
                      {allowed ? "Revoke peer" : "Allow peer"}
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-7 lg:order-1">
                  <p className="eyebrow">02 — Native App · v2.1</p>
                  <h3 className="mt-4 text-[clamp(2.4rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.035em]">
                    Campus<span className="serif-i">Pro</span>
                  </h3>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                    A native SwiftUI campus app for macOS and iPhone where each student&rsquo;s own
                    laptop is the server. No central server, no demo data — it starts empty and
                    becomes yours.
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed" style={{ color: "var(--taupe)" }}>
                    Students on the same Wi-Fi share Library materials peer-to-peer. Sharing is
                    opt-in and off by default: the owner must explicitly Allow a peer, browsing is
                    pull-only, downloads are SHA-256 verified, and only Library files are ever
                    exposed — never attendance, timetable or profile. The two-device campus test
                    is the honest next step.
                  </p>
                  <Meta items={["SwiftUI", "macOS · iOS", "Peer-to-Peer", "Offline-First"]} />
                  <div className="mt-7">
                    <ExtLink href="https://github.com/Aryan-Explore/CampusPro">GitHub repository</ExtLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </article>

          {/* JARVIS */}
          <article className="mt-20 border-t pt-12" style={{ borderColor: "var(--line)" }}>
            <Reveal>
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="eyebrow">03 — Native Assistant · v3.0 · In Progress</p>
                  <h3 className="mt-4 text-[clamp(2.4rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.035em]">
                    JARVIS
                  </h3>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                    A native Swift/SwiftUI voice assistant for macOS — one luminous orb, almost no
                    chrome. It greets you, opens the mic, and wakes only on &ldquo;Hey Jarvis&rdquo;.
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed" style={{ color: "var(--taupe)" }}>
                    A context pack on every turn, a 21-tool router, 55 of 55 tests passing, and
                    on-device answers via Apple FoundationModels with zero API keys. Keys, when
                    used, live only in the macOS Keychain. Still being built — honestly.
                  </p>
                  <Meta items={["Swift · SwiftUI", "macOS", "Voice-First", "On-Device AI"]} />
                  <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                    <ExtLink href="https://github.com/Aryan-Explore/JARVIS-AI">Legacy web version</ExtLink>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div
                    className={`flex flex-col items-center border px-6 py-10 ${awake ? "orb-awake" : ""}`}
                    style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
                  >
                    <div className="relative flex h-44 w-44 items-center justify-center" aria-hidden="true">
                      <div className="orb-ring-dashed absolute inset-0" />
                      <div className="orb-ring absolute inset-5" />
                      <div className="orb-ring absolute inset-11" style={{ borderColor: "var(--line)" }} />
                      <div
                        className="orb-core h-4 w-4 rounded-full transition-colors duration-500"
                        style={{ background: awake ? "var(--cream)" : "var(--taupe-dim)" }}
                      />
                    </div>
                    <p className="mono mt-8 min-h-5 text-center text-[0.72rem] tracking-[0.12em] uppercase" style={{ color: awake ? "var(--cream)" : "var(--taupe)" }} role="status">
                      {awake ? "Listening — greeting first, then your command" : "Asleep — say the words"}
                    </p>
                    <button
                      type="button"
                      aria-pressed={awake}
                      onClick={() => setAwake((v) => !v)}
                      className="mt-5 cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
                      style={{ borderColor: "var(--line-strong)" }}
                    >
                      &ldquo;Hey Jarvis&rdquo;
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </article>

          {/* DormEase — archive */}
          <article className="mt-20 border-t pt-10" style={{ borderColor: "var(--line)" }}>
            <Reveal>
              <div className="grid gap-6 md:grid-cols-12 md:items-baseline">
                <p className="eyebrow md:col-span-3">04 — Archive</p>
                <div className="md:col-span-6">
                  <h3 className="text-3xl font-semibold tracking-[-0.025em]">
                    Dorm<span className="serif-i">Ease</span>
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed" style={{ color: "var(--taupe)" }}>
                    Hostel life, finally in order — a professional webpage bringing food,
                    maintenance, laundry, attendance and announcements together for students
                    and wardens.
                  </p>
                  <Meta items={["React", "TypeScript", "Tailwind CSS"]} />
                </div>
                <div className="flex flex-col gap-2.5 md:col-span-3 md:items-end">
                  <ExtLink href="https://dormease-nine.vercel.app">Live webpage</ExtLink>
                  <ExtLink href="https://github.com/Aryan-Explore/DORMEASE">GitHub repository</ExtLink>
                </div>
              </div>
            </Reveal>
          </article>
        </section>

        {/* About */}
        <section id="about" className={`${wrap} py-24 sm:py-32`}>
          <SectionHead index="03" label="About">
            Who I <span className="serif-i">am</span>
          </SectionHead>
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-lg leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                I&rsquo;m a software engineering undergrad at Siksha &rsquo;O&rsquo; Anusandhan
                University (ITER), focused on responsive, scalable applications with real
                emphasis on UI, motion and component architecture.
              </p>
              <p className="mt-5 leading-relaxed" style={{ color: "var(--taupe)" }}>
                Most of my work serves students — resource sharing, hostel operations, campus
                life — where the challenge is making something feel calm and obvious. This
                summer I shipped production work at a startup, too. I&rsquo;m currently expanding
                into full-stack and AI-assisted engineering workflows.
              </p>
              <p className="serif-i mt-8 text-2xl" style={{ color: "var(--cream)" }}>
                What&rsquo;s open in my browser right now.
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-x-8 min-[420px]:grid-cols-2">
                {["RAG systems", "LLM integration", "Prompt engineering", "Component architecture"].map((item) => (
                  <li key={item} className="border-t py-3 text-[0.95rem]" style={{ borderColor: "var(--line)", color: "var(--ink-dim)" }}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="lg:col-span-6">
              <dl>
                {[
                  ["Languages", "JavaScript · Java · Python · Swift · TypeScript"],
                  ["Frontend", "React · Next.js · Tailwind CSS · Framer Motion · SwiftUI"],
                  ["Backend", "Node.js · Express"],
                  ["Database", "MySQL"],
                  ["Tools", "Git · GitHub · Figma"],
                ].map(([term, def]) => (
                  <div key={term} className="grid grid-cols-[110px_1fr] gap-4 border-t py-4 sm:grid-cols-[150px_1fr]" style={{ borderColor: "var(--line)" }}>
                    <dt className="eyebrow pt-1">{term}</dt>
                    <dd className="leading-relaxed" style={{ color: "var(--ink-dim)" }}>{def}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className={`${wrap} py-24 sm:py-32`}>
          <SectionHead index="04" label="Experience">
            Where I&rsquo;ve <span className="serif-i">been</span>
          </SectionHead>

          <article className="mt-14 border-t pt-12" style={{ borderColor: "var(--line)" }}>
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="eyebrow">22 May — 16 July 2026 · Summer Internship</p>
                  <h3 className="mt-4 text-[clamp(2.2rem,5.5vw,4rem)] leading-none font-semibold tracking-[-0.03em]">
                    GETALONG
                  </h3>
                  <p className="serif-i mt-3 text-2xl" style={{ color: "var(--cream)" }}>
                    Founder&rsquo;s Office &amp; Technology Intern
                  </p>
                  <p className="mt-6 max-w-xl leading-relaxed" style={{ color: "var(--taupe)" }}>
                    An early-stage social-connection startup creating meaningful friendships
                    through thoughtfully curated, personality-based social circles. I worked
                    across both the technical and strategic sides of the company:
                  </p>
                  <ul className="mt-6 max-w-xl">
                    {[
                      "Designed, developed and shipped the responsive landing page — React.js and Tailwind CSS",
                      "Competitive and market research, and investor-opportunity research",
                      "Built AI-agent skills to streamline investor research and generate marketing insights",
                      "Early product development — personality-based matching questionnaires, grouping users into curated circles of 4–6 by compatibility",
                    ].map((line) => (
                      <li key={line} className="border-t py-3.5 leading-relaxed" style={{ borderColor: "var(--line)", color: "var(--ink-dim)" }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                  <Meta items={["Frontend", "AI Workflows", "Prompt Engineering", "Product Thinking", "Startup Operations"]} />
                </div>
                <div className="lg:col-span-5">
                  <figure>
                    <button
                      type="button"
                      onClick={() => setCertOpen(true)}
                      className="block w-full cursor-pointer border p-2 text-left transition-transform duration-300 hover:-translate-y-1"
                      style={{ borderColor: "var(--line-strong)", background: "var(--bg-soft)" }}
                      aria-label="View GETALONG internship completion certificate full-size"
                    >
                      <img
                        src={CERTIFICATE_DATA_URI}
                        alt="GETALONG internship completion certificate for Aryan Varma"
                        className="block h-auto w-full"
                        loading="lazy"
                      />
                    </button>
                    <figcaption className="mt-4">
                      <span className="serif-i text-xl" style={{ color: "var(--ink-dim)" }}>
                        &ldquo;Be part of something you remember.&rdquo;
                      </span>
                      <span className="mono mt-2 block text-[0.68rem] tracking-[0.14em] uppercase" style={{ color: "var(--taupe-dim)" }}>
                        Certificate of completion — signed Divyanshi Gupta, Founder · Tap to view
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </Reveal>
          </article>

          <Reveal className="mt-16">
            <ul>
              {[
                ["2023 — Present", "Siksha 'O' Anusandhan University (ITER)", "B.Tech, Computer Science & Engineering"],
                ["Developer Event", "Google Developer Groups Cloud, Bhubaneswar", "GPT in the Cloud — LLM applications, RAG pipelines, prompt engineering"],
                ["Exposure", "JPMorgan Chase & Co., SEP Roadshow", "Enterprise software practices and large-scale product development"],
                ["Achievement", "1st Place — Marketing Wizard, ITER", "Strategy-based, data-driven pitching competition"],
                ["Achievement", "B-Plan Participant — E-SUMMIT '25", "Organised by ED-Cell, IIEC, OUTR"],
              ].map(([when, what, note]) => (
                <li
                  key={what}
                  className="grid gap-1 border-t py-5 sm:grid-cols-12 sm:gap-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="eyebrow pt-1 sm:col-span-3">{when}</span>
                  <span className="font-medium tracking-[-0.01em] sm:col-span-4">{what}</span>
                  <span className="leading-relaxed sm:col-span-5" style={{ color: "var(--taupe)" }}>{note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" className={`${wrap} py-24 sm:py-32`}>
          <SectionHead index="05" label="Contact">
            Let&rsquo;s build <span className="serif-i">something</span>
          </SectionHead>
          <Reveal className="mt-12">
            <p className="max-w-xl text-lg leading-relaxed" style={{ color: "var(--taupe)" }}>
              Open to internships, collaborations, and quietly ambitious side projects. The
              fastest way to reach me is email.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="u-link mt-8 inline-block max-w-full text-[clamp(1.4rem,5vw,3.2rem)] font-semibold tracking-[-0.03em] [overflow-wrap:anywhere]"
            >
              {EMAIL}
            </a>
            <div className="mono mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[0.72rem] tracking-[0.14em] uppercase" style={{ color: "var(--taupe)" }}>
              <a className="u-link py-1" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="u-link py-1" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="u-link py-1" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t" style={{ borderColor: "var(--line)" }}>
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-10`}>
          <div className="flex items-center gap-4">
            <Logo size={44} bob={6} />
            <div>
              <p className="font-semibold tracking-[-0.01em]">Aryan Varma</p>
              <p className="mono mt-0.5 text-[0.65rem] tracking-[0.16em] uppercase" style={{ color: "var(--taupe-dim)" }}>
                Built with restraint
              </p>
            </div>
          </div>
          <p className="mono text-[0.68rem] tracking-[0.16em] uppercase" style={{ color: "var(--taupe-dim)" }}>
            © 2027 Aryan Varma
          </p>
        </div>
      </footer>

      {certOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="GETALONG internship completion certificate"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-10"
          style={{ background: "rgba(10,9,8,0.94)" }}
          onClick={() => setCertOpen(false)}
        >
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={CERTIFICATE_DATA_URI}
              alt="GETALONG internship completion certificate for Aryan Varma, 22 May to 16 July 2026, signed by Divyanshi Gupta"
              className="max-h-[82svh] w-auto max-w-full border"
              style={{ borderColor: "var(--line-strong)" }}
            />
            <figcaption className="mt-4 flex items-center justify-between gap-4">
              <span className="mono text-[0.68rem] tracking-[0.14em] uppercase" style={{ color: "var(--taupe)" }}>
                GETALONG · 22 May — 16 July 2026
              </span>
              <button
                type="button"
                onClick={() => setCertOpen(false)}
                className="mono cursor-pointer rounded-full border px-4 py-2 text-[0.7rem] tracking-[0.14em] uppercase"
                style={{ borderColor: "var(--line-strong)" }}
                autoFocus
              >
                Close
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
