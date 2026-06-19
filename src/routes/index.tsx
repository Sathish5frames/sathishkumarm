import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, Mail, MapPin, Phone, Linkedin, Facebook, Youtube, Globe,
  Menu, X, Play, Sparkles, Compass, Lightbulb, Film, Layers,
  PenTool, Palette, Video, Megaphone, Package, Share2, BookOpen, Camera, Quote, Linkedin as LinkedinIcon,
} from "lucide-react";
import { Counter } from "@/components/Counter";
import portrait from "@/assets/portrait.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import workMotion from "@/assets/work-motion.jpg";
import workBrand from "@/assets/work-brand.jpg";
import workVideo from "@/assets/work-video.jpg";
import workSocial from "@/assets/work-social.jpg";
import workPackaging from "@/assets/work-packaging.jpg";
import workDigital from "@/assets/work-digital.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sathish Kumar Murugesan — Creative Director & Motion Designer" },
      { name: "description", content: "Award-caliber Creative Director from Chennai. 11+ years crafting motion graphics, brand identity and cinematic video for 700+ clients." },
      { property: "og:title", content: "Sathish Kumar Murugesan — Creative Director" },
      { property: "og:description", content: "Crafting stories through design, motion & innovation." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

// ---------- Loader ----------
function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[100] grid place-items-center bg-background"
    >
      <div className="relative">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
          className="absolute -bottom-3 left-0 h-px w-full origin-left bg-gradient-to-r from-transparent via-primary to-transparent"
        />
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-display text-3xl tracking-[0.3em] text-gradient-gold md:text-5xl"
        >
          SATHISH·KM
        </motion.span>
      </div>
    </motion.div>
  );
}

// ---------- Nav ----------
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 lg:px-12">
        <a href="#top" className={`group flex items-center gap-2 transition ${scrolled ? "glass-gold rounded-full px-4 py-2" : ""}`}>
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.6_0.13_60)] text-primary-foreground">
            <span className="font-display text-sm font-bold">S</span>
          </div>
          <span className="hidden font-display text-sm tracking-[0.25em] text-foreground/90 sm:inline">SATHISH·KM</span>
        </a>
        <nav className={`hidden items-center gap-1 rounded-full px-2 py-2 md:flex ${scrolled ? "glass-gold" : "glass"}`}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition hover:bg-primary/10 hover:text-primary">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition hover:shadow-[var(--shadow-gold)] md:inline-flex">
          Let's Talk <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full glass md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-display tracking-[0.25em]">MENU</span>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full glass" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-6 pt-8">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.05 * i } }}
                  className="border-b border-border/40 py-5 font-display text-3xl tracking-tight"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// ---------- Hero ----------
function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-32 lg:pt-40">
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <img src={heroBg} alt="" className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-radial-gold)" }} />
      </motion.div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mb-8 inline-flex items-center gap-3 rounded-full glass-gold px-4 py-2 text-xs uppercase tracking-[0.25em] text-primary">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-primary" /></span>
            Available for select projects · 2026
          </motion.div>

          <h1 className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-tight">
            {["Crafting", "Stories", "Through"].map((w, i) => (
              <motion.span key={w} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="mr-4 inline-block">
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="italic shimmer-text">
              Design, Motion
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }} className="mx-3 inline-block text-primary">&</motion.span>
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="italic shimmer-text">
              Innovation
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Creative Director with <span className="text-foreground">11+ years</span> of experience delivering high-impact visual solutions for <span className="text-foreground">700+ clients</span> across industries — from global brands to ambitious startups.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#work" className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition hover:shadow-[var(--shadow-gold)]">
              View Portfolio
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-foreground/15 transition group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
            <a href="#contact" className="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 text-sm font-semibold uppercase tracking-wider text-foreground transition hover:border-primary hover:text-primary">
              Contact Me
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-16 grid max-w-lg grid-cols-3 gap-6">
            {[
              { v: 1000, l: "Videos Created" },
              { v: 700, l: "Clients Served" },
              { v: 500, l: "Creative Concepts" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl text-gradient-gold md:text-4xl"><Counter value={s.v} /></div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-w-md float-y">
            <div className="absolute -inset-6 rounded-[2rem]" style={{ background: "var(--gradient-radial-gold)" }} />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] glass-gold">
              <img src={portrait} alt="Sathish Kumar Murugesan" className="h-full w-full object-cover" width={896} height={1152} />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 }} className="absolute -left-6 top-12 rounded-2xl glass-gold px-4 py-3 shadow-[var(--shadow-elegant)]">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Based in</div>
              <div className="font-display text-lg">Chennai · India</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.7 }} className="absolute -right-4 bottom-20 rounded-2xl glass-gold px-4 py-3 shadow-[var(--shadow-elegant)]">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Role</div>
              <div className="font-display text-lg">Creative Director</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Scroll
          <div className="h-10 w-px bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Marquee ----------
function Marquee() {
  const items = ["Motion Graphics", "Brand Identity", "Video Production", "Storytelling", "Creative Direction", "Digital Marketing", "Character Design"];
  const loop = [...items, ...items];
  return (
    <section className="border-y border-border/40 py-8">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee gap-12 pr-12">
          {loop.map((t, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12">
              <span className="font-display text-2xl italic text-muted-foreground md:text-4xl">{t}</span>
              <Sparkles className="h-4 w-4 shrink-0 text-primary" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- About ----------
function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:col-span-4">
          <div className="sticky top-32">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">— 01 / About</span>
            <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
              About <em className="text-gradient-gold not-italic">Me</em>
            </h2>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-8 lg:text-xl">
          <p className="text-2xl text-foreground md:text-3xl">
            I am <span className="text-gradient-gold">Sathish Kumar Murugesan</span> — a Creative Director specialising in motion graphics, branding, video production, storytelling and digital marketing.
          </p>
          <p>
            Over the past decade I've evolved from a graphic designer into a creative leader managing multidisciplinary teams and delivering visual experiences for global brands and ambitious startups.
          </p>
          <p>
            My passion for creativity, storytelling and innovation drives every project I lead — from the first sketch to the final frame.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-8 sm:grid-cols-4">
            {[
              { k: "Discipline", v: "Direction" },
              { k: "Industry", v: "Visual" },
              { k: "Based", v: "Chennai" },
              { k: "Status", v: "Available" },
            ].map((b) => (
              <div key={b.k} className="rounded-2xl glass p-4">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{b.k}</div>
                <div className="mt-1 font-display text-lg text-foreground">{b.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Experience ----------
const EXPERIENCE = [
  {
    role: "Associate Manager — Visual Design",
    company: "Hurix Systems Pvt. Ltd.",
    years: "2021 – 2023",
    items: ["Creative Direction", "Motion Design Supervision", "Video Production Management", "Storyboarding", "Team Leadership", "Client Communication"],
  },
  {
    role: "Creative Head",
    company: "Gboom Software Pvt. Ltd.",
    years: "2013 – 2019",
    items: ["Led team of 10 creatives", "Branding campaigns", "Motion graphics production", "Advertising concepts", "Visual storytelling"],
  },
  {
    role: "Senior Multimedia Specialist",
    company: "Gboom Software Pvt. Ltd.",
    years: "2010 – 2013",
    items: ["200+ animated videos", "App promotional videos", "Product demonstrations"],
  },
  {
    role: "Graphic Designer",
    company: "Tekmass Solutions",
    years: "2007 – 2010",
    items: ["Branding", "Print design", "Advertising creatives"],
  },
];

function Experience() {
  return (
    <section id="experience" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20 max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">— 02 / Journey</span>
          <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
            A decade of <em className="text-gradient-gold not-italic">creative leadership</em>.
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-2 bottom-0 w-px bg-gradient-to-b from-primary via-border to-transparent md:left-1/2" />
          <div className="space-y-16">
            {EXPERIENCE.map((e, i) => (
              <motion.div
                key={e.role}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`relative grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}
              >
                <div className="absolute left-4 top-3 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-primary shadow-[0_0_0_4px_oklch(0.13_0.005_60),0_0_20px_oklch(0.82_0.13_82_/_0.6)] md:left-1/2" />
                <div className={`pl-12 md:pl-0 ${i % 2 === 1 ? "md:[direction:ltr] md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="text-xs uppercase tracking-[0.3em] text-primary">{e.years}</div>
                  <h3 className="mt-3 font-display text-3xl leading-tight">{e.role}</h3>
                  <div className="mt-2 text-sm text-muted-foreground">{e.company}</div>
                </div>
                <div className={`pl-12 md:pl-0 ${i % 2 === 1 ? "md:[direction:ltr] md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="rounded-2xl glass-gold p-6">
                    <ul className="space-y-2 text-sm text-muted-foreground" dir="ltr">
                      {e.items.map((it) => (
                        <li key={it} className="flex items-center gap-3">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Skills ----------
const CREATIVE_SKILLS = ["Creative Direction", "Branding", "Storyboarding", "Concept Development", "Motion Graphics", "Video Production", "Character Design", "Advertising"];
const SOFTWARE_SKILLS = [
  { n: "Adobe After Effects", v: 95 },
  { n: "Photoshop", v: 95 },
  { n: "Premiere Pro", v: 90 },
  { n: "Illustrator", v: 90 },
  { n: "Animate", v: 85 },
  { n: "InDesign", v: 85 },
];

function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">— 03 / Capabilities</span>
            <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
              Craft meets <em className="text-gradient-gold not-italic">tooling</em>.
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl glass-gold p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary">
              <Palette className="h-4 w-4" /> Creative
            </div>
            <div className="flex flex-wrap gap-2">
              {CREATIVE_SKILLS.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-full border border-border bg-card/40 px-4 py-2 text-sm text-foreground transition hover:border-primary hover:text-primary"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl glass-gold p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary">
              <PenTool className="h-4 w-4" /> Software
            </div>
            <div className="space-y-5">
              {SOFTWARE_SKILLS.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>{s.n}</span>
                    <span className="text-primary">{s.v}%</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-[oklch(0.7_0.12_70)] to-primary"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Work ----------
const CATEGORIES = ["All", "Motion Graphics", "Brand Identity", "Video Production", "Social Media", "Packaging", "Digital Marketing"] as const;
type Category = typeof CATEGORIES[number];

const PROJECTS: { title: string; cat: Exclude<Category, "All">; desc: string; img: string; year: string; size: "tall" | "wide" | "sq" }[] = [
  { title: "Liquid Gold — Brand Film", cat: "Motion Graphics", desc: "A 60-second cinematic motion piece for a luxury spirits launch — blending fluid simulation, typography and orchestral sound design.", img: workMotion, year: "2024", size: "tall" },
  { title: "Maison Noir Identity", cat: "Brand Identity", desc: "Complete brand identity for a premium hospitality group spanning logomark, stationery and signage system.", img: workBrand, year: "2024", size: "sq" },
  { title: "Aperture — Documentary", cat: "Video Production", desc: "Directed and edited a long-form documentary on Indian cinematographers — premiered at a regional film festival.", img: workVideo, year: "2023", size: "wide" },
  { title: "Pulse Campaign", cat: "Social Media", desc: "A 12-asset social campaign for a fintech startup that drove 4.2M impressions in its first week.", img: workSocial, year: "2024", size: "sq" },
  { title: "Obsidian Packaging", cat: "Packaging", desc: "Minimalist matte-black packaging system for a niche fragrance house, featuring gold foil embossing.", img: workPackaging, year: "2023", size: "tall" },
  { title: "Velocity Dashboard", cat: "Digital Marketing", desc: "Performance-marketing creative system and reporting visuals for a B2B SaaS — increased CTR by 38%.", img: workDigital, year: "2024", size: "wide" },
];

function Work() {
  const [filter, setFilter] = useState<Category>("All");
  const [active, setActive] = useState<typeof PROJECTS[number] | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <section id="work" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">— 04 / Selected Work</span>
            <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
              Featured <em className="text-gradient-gold not-italic">projects</em>.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wider transition ${filter === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid auto-rows-[280px] grid-cols-1 gap-5 md:grid-cols-2 md:auto-rows-[320px] lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.button
                layout
                key={p.title}
                onClick={() => setActive(p)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl text-left ${p.size === "tall" ? "lg:row-span-2" : ""} ${p.size === "wide" ? "lg:col-span-2" : ""}`}
              >
                <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full glass-gold px-3 py-1 text-[10px] uppercase tracking-widest text-primary">{p.cat}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full glass-gold opacity-0 transition group-hover:opacity-100">
                      <Play className="h-4 w-4 text-primary" />
                    </span>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.year}</div>
                    <h3 className="mt-1 font-display text-2xl leading-tight md:text-3xl">{p.title}</h3>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-background/85 p-4 backdrop-blur-xl"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl glass-gold md:grid-cols-2"
            >
              <button onClick={() => setActive(null)} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-background/70 backdrop-blur" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-square md:aspect-auto">
                <img src={active.img} alt={active.title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 grid place-items-center bg-black/30">
                  <div className="grid h-20 w-20 place-items-center rounded-full glass-gold">
                    <Play className="h-7 w-7 text-primary" />
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <span className="text-xs uppercase tracking-[0.3em] text-primary">{active.cat} · {active.year}</span>
                <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{active.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{active.desc}</p>
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl border border-border p-3"><div className="text-[10px] uppercase tracking-widest text-muted-foreground">Role</div><div>Creative Direction</div></div>
                  <div className="rounded-xl border border-border p-3"><div className="text-[10px] uppercase tracking-widest text-muted-foreground">Format</div><div>Multi-channel</div></div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ---------- Process ----------
const PROCESS = [
  { n: "01", t: "Research", d: "Audience, market and brand audits to ground every decision in insight.", icon: Compass },
  { n: "02", t: "Ideation", d: "Concept sprints, mood frames and creative directions to chart possibilities.", icon: Lightbulb },
  { n: "03", t: "Storyboarding", d: "Frame-by-frame narrative architecture that aligns vision before production.", icon: Layers },
  { n: "04", t: "Production & Delivery", d: "Cinematic execution with motion, sound and craft — shipped on time.", icon: Film },
];

function Process() {
  return (
    <section id="process" className="relative py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">— 05 / Process</span>
          <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
            From insight to <em className="text-gradient-gold not-italic">impact</em>.
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl glass-gold p-7"
            >
              <div className="absolute -right-4 -top-4 font-display text-[7rem] leading-none text-primary/8 group-hover:text-primary/15 transition">{p.n}</div>
              <p.icon className="relative h-7 w-7 text-primary" />
              <h3 className="relative mt-6 font-display text-2xl">{p.t}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Achievements ----------
function Achievements() {
  const items = [
    { v: 1000, l: "Videos Produced" },
    { v: 700, l: "Clients Served" },
    { v: 11, l: "Years Experience" },
    { v: 500, l: "Creative Concepts" },
  ];
  return (
    <section className="relative border-y border-border/40 py-24">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-radial-gold)" }} />
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-6 lg:grid-cols-4 lg:px-12">
        {items.map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
            <div className="font-display text-5xl text-gradient-gold md:text-7xl"><Counter value={s.v} /></div>
            <div className="mt-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ---------- Testimonials ----------
const TESTIMONIALS = [
  { q: "Sathish brings a rare blend of strategic clarity and cinematic craft. Our brand film became our highest-converting asset of the year.", n: "Aravind Rao", r: "Marketing Director, Fintech" },
  { q: "From storyboard to final cut, every frame felt intentional. He elevated our launch into an experience.", n: "Priya Menon", r: "Founder, Lifestyle Startup" },
  { q: "A creative leader who listens, then surprises you with something better than you imagined. We trust him with our biggest campaigns.", n: "Rahul Verma", r: "Head of Brand, Agency" },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
        <Quote className="mx-auto h-10 w-10 text-primary/60" />
        <div className="relative mt-10 h-[200px] md:h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 font-display text-2xl italic leading-snug md:text-4xl"
            >
              "{TESTIMONIALS[i].q}"
              <footer className="mt-8 text-sm not-italic">
                <div className="text-foreground">{TESTIMONIALS[i].n}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{TESTIMONIALS[i].r}</div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-1.5 bg-border"}`} aria-label={`Slide ${idx + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Education + Interests ----------
const INTERESTS = [
  { l: "Motion Graphics", i: Film },
  { l: "Storytelling", i: BookOpen },
  { l: "Branding", i: Palette },
  { l: "Video Production", i: Video },
  { l: "Character Design", i: PenTool },
  { l: "Digital Promotion", i: Megaphone },
  { l: "Poetry Writing", i: Sparkles },
  { l: "Reading Books", i: BookOpen },
];

function EducationInterests() {
  return (
    <section className="relative py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">— 06 / Education</span>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Foundations.</h2>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 rounded-3xl glass-gold p-8">
            <Camera className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-display text-2xl">Bachelor of Engineering</h3>
            <div className="mt-1 text-muted-foreground">Computer Science</div>
            <div className="mt-4 border-t border-border/50 pt-4 text-sm">
              <div className="text-foreground">Anna University</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Chennai, India</div>
            </div>
          </motion.div>
        </div>
        <div className="lg:col-span-7">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">— 07 / Interests</span>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Beyond the brief.</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {INTERESTS.map((it, i) => (
              <motion.div
                key={it.l}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="aspect-square rounded-2xl glass p-4 flex flex-col items-start justify-between"
              >
                <it.i className="h-5 w-5 text-primary" />
                <div className="text-sm">{it.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Contact ----------
function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-radial-gold)" }} />
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">— 08 / Contact</span>
          <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-7xl">
            Let's craft something <em className="text-gradient-gold not-italic">unforgettable</em>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2">
            <div className="rounded-3xl glass-gold p-8 md:p-10">
              <div className="font-display text-3xl">Sathish Kumar M.</div>
              <div className="mt-1 text-xs uppercase tracking-[0.3em] text-primary">Creative Director</div>

              <div className="mt-8 space-y-5 text-sm">
                <a href="mailto:satheshrm@gmail.com" className="group flex items-start gap-4 transition hover:text-primary">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full glass"><Mail className="h-4 w-4 text-primary" /></span>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</div>
                    <div className="truncate">satheshrm@gmail.com</div>
                  </div>
                </a>
                <a href="tel:+919092882809" className="group flex items-start gap-4 transition hover:text-primary">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full glass"><Phone className="h-4 w-4 text-primary" /></span>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Phone</div>
                    <div>+91 90928 82809</div>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full glass"><MapPin className="h-4 w-4 text-primary" /></span>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Location</div>
                    <div>Chennai, India</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-border/50 pt-6">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Follow</div>
                <div className="mt-3 flex gap-2">
                  {[
                    { i: LinkedinIcon, l: "LinkedIn" },
                    { i: Globe, l: "Behance" },
                    { i: Facebook, l: "Facebook" },
                    { i: Youtube, l: "YouTube" },
                  ].map((s) => (
                    <a key={s.l} href="#" aria-label={s.l} className="grid h-10 w-10 place-items-center rounded-full glass transition hover:bg-primary hover:text-primary-foreground">
                      <s.i className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! I'll be in touch shortly."); }}
            className="rounded-3xl glass-gold p-8 md:p-10 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Name</span>
                <input required className="mt-2 w-full rounded-xl border border-border bg-input/30 px-4 py-3 text-sm outline-none transition focus:border-primary" />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</span>
                <input required type="email" className="mt-2 w-full rounded-xl border border-border bg-input/30 px-4 py-3 text-sm outline-none transition focus:border-primary" />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Project Brief</span>
              <textarea required rows={6} className="mt-2 w-full resize-none rounded-xl border border-border bg-input/30 px-4 py-3 text-sm outline-none transition focus:border-primary" placeholder="Tell me about your vision…" />
            </label>
            <button type="submit" className="group mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition hover:shadow-[var(--shadow-gold)]">
              Send Message
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-foreground/15 transition group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left lg:px-12">
        <div>
          <div className="font-display text-2xl italic text-gradient-gold">Design. Motion. Storytelling.</div>
          <div className="mt-1 text-xs text-muted-foreground">© 2026 Sathish Kumar Murugesan. All rights reserved.</div>
        </div>
        <a href="#top" className="text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:text-primary">↑ Back to top</a>
      </div>
    </footer>
  );
}

// ---------- Floating Contact ----------
function FloatingContact() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-gold)] transition hover:scale-110 md:bottom-8 md:right-8"
          aria-label="Contact"
        >
          <Mail className="h-5 w-5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

function Index() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative">
      <AnimatePresence>{!loaded && <Loader onDone={() => setLoaded(true)} />}</AnimatePresence>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Work />
        <Process />
        <Achievements />
        <Testimonials />
        <EducationInterests />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
