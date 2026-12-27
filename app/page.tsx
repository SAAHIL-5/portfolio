"use client";

import { useState, useEffect, useRef } from "react";
import { motion, MotionConfig, AnimatePresence } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  Menu,
  X,
  Moon,
  Sun,
  LayoutGrid,
  List,
  Copy,
  Check,
  Plus,
} from "lucide-react";
import {
  email,
  github,
  linkedin,
  skills,
  projects,
  type Project,
} from "./data";
import { ResumeLink, ResumePreview } from "./ResumePreview";
import { ProjectArt } from "./ProjectArt";

const links = ["Projects", "Experience", "Skills", "About"];
const external = { target: "_blank", rel: "noopener noreferrer" };

function Brand() {
  return (
    <a className="mark" href="#home" aria-label="Sahil Kumar, home">
      SK<span>.</span>
    </a>
  );
}

function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="flex gap-2 items-center text-[13px] sm:text-sm font-medium">
      <MapPin size={16} aria-hidden />
      Noida, India
      <span className="h-3 w-px bg-white/50 mx-0.5 sm:mx-1" />
      <span>{time} IST</span>
    </div>
  );
}

function Header({ night, toggle }: { night: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const click = (event: PointerEvent) => {
      if (!(event.target as Element).closest("header")) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", click);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", click);
    };
  }, [open]);
  return (
    <header className="frame flex justify-between items-center relative z-10 h-[78px] md:h-[96px]">
      <a className="profile" href="#home" aria-label="Sahil Kumar, home">
        <img src="/sahil.webp" width="1254" height="1254" alt="Sahil Kumar" />
      </a>
      <nav
        aria-label="Main menu"
        id="navigation"
        className={open ? "expanded" : ""}
      >
        {links.map((link) => (
          <a
            key={link}
            href={"#" + link.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2 md:gap-4">
        <button
          aria-label={night ? "Use light mode" : "Use dark mode"}
          onClick={toggle}
          className="round theme"
        >
          {night ? <Sun size={20} /> : <Moon size={19} />}
        </button>
        <a
          className="pill primary contact"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Get in touch
        </a>
        <button
          ref={trigger}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
          className="md:hidden p-1"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function ProjectLinks({ item }: { item: Project }) {
  return (
    <div className="project-links flex items-center gap-6 text-[15px] font-medium">
      <a {...external} href={item.demo} aria-label={item.title + " live demo"}>
        Live demo
      </a>
      <a
        {...external}
        href={item.repo}
        aria-label={item.title + " on GitHub"}
        className="inline-flex items-center gap-1.5"
      >
        <Github size={17} />
        GitHub
      </a>
    </div>
  );
}

function Projects() {
  const [list, setList] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (active && dialog.current && !dialog.current.open)
      dialog.current.showModal();
  }, [active]);
  return (
    <section id="projects" className="frame projects-area">
      <div className="flex items-center justify-between mb-8 md:mb-11">
        <h2>Projects</h2>
        <div
          className="view-mode flex p-1 gap-0.5 rounded-full"
          role="group"
          aria-label="Project layout"
        >
          {[LayoutGrid, List].map((Icon, i) => (
            <button
              key={i}
              className="round"
              aria-pressed={Number(list) === i}
              aria-label={i ? "List view" : "Grid view"}
              onClick={() => setList(Boolean(i))}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>
      <div
        className={
          list ? "rows" : "tiles grid md:grid-cols-3 gap-12 md:gap-5 lg:gap-7"
        }
      >
        {projects.map((p) => (
          <motion.article
            layout="position"
            transition={{ duration: 0.35 }}
            key={p.id}
            className="project min-w-0"
          >
            <button
              className={"art " + p.id}
              aria-label={"Read about " + p.title}
              onClick={() => setActive(p)}
            >
              <ProjectArt id={p.id} />
            </button>
            <div className="details">
              <h3>
                <button
                  className="text-left flex justify-between items-center gap-2 w-full"
                  onClick={() => setActive(p)}
                >
                  {p.title}
                  <span className="more" aria-hidden>
                    <Plus size={17} />
                  </span>
                </button>
              </h3>
              <p>{p.summary}</p>
              <ProjectLinks item={p} />
            </div>
          </motion.article>
        ))}
      </div>
      <dialog
        aria-labelledby="project-title"
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {active && (
          <motion.div
            initial={{ opacity: 0.7, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="modal-content"
          >
            <button
              aria-label="Close project"
              className="round close"
              onClick={() => dialog.current?.close()}
            >
              <X size={19} />
            </button>
            <h2 id="project-title">{active.title}</h2>
            <div className="flex flex-wrap gap-2 my-5">
              {active.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
            {active.detail.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <ProjectLinks item={active} />
          </motion.div>
        )}
      </dialog>
    </section>
  );
}

function Background() {
  return (
    <>
      <div className="wash">
        <section id="experience" className="frame split">
          <h2>Experience</h2>
          <div className="md:pt-2">
            <div className="line">
              <h3>Tata Consultancy Services</h3>
              <span>Aug 2026 – Present</span>
            </div>
            <div className="mt-2 mb-6 font-medium">
              Assistant System Engineer · Noida, India
            </div>
            <p>
              I completed the TCS Initial Learning Program in November 2026.
              During training, I built a bank management application with an
              Angular interface and a Java and Spring Boot backend.
            </p>
          </div>
        </section>
        <section id="skills" className="frame split">
          <h2>Skills</h2>
          <dl className="md:pt-2">
            {skills.map(([category, value]) => (
              <div className="skill" key={category}>
                <dt>{category}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <section className="frame split" id="about">
        <h2>About me</h2>
        <div>
          <p className="lead">
            I’m a full-stack developer based in Noida. I design PostgreSQL
            schemas, build APIs and turn them into interfaces with React.
          </p>
          <p>
            I’ve also solved over 100 problems in C++ on LeetCode and
            GeeksforGeeks, covering graph traversal, binary search and dynamic
            programming.
          </p>
          <h3>Education</h3>
          <div className="line">
            <strong>Chandigarh University</strong>
            <span>Aug 2022 – Jun 2026</span>
          </div>
          <p>B.E. in Computer Science · CGPA 7.34/10</p>
          <h3>Certifications</h3>
          <div className="line">
            <strong>Cloud Computing</strong>
            <span>NPTEL · 78/100</span>
          </div>
          <div className="line mt-4">
            <strong>React Native</strong>
            <span>Meta via Coursera</span>
          </div>
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Email copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email")!);
      const sel = getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      setFeedback("Email selected. Use Copy to save it.");
    }
  };
  return (
    <footer id="contact" className="scenic">
      <div className="frame text-center">
        <h2>Get in touch</h2>
        <div className="mt-6 flex justify-center items-center gap-3 relative">
          <a id="email" href={"mailto:" + email}>
            {email}
          </a>
          <button
            className="round copy"
            aria-label="Copy email address"
            onClick={copy}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={feedback}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.7 }}
              >
                {feedback === "Email copied" ? (
                  <Check size={18} />
                ) : (
                  <Copy size={18} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
          <span role="status" className="absolute top-full pt-2 text-sm">
            {feedback}
          </span>
        </div>
        <div className="footer-bar flex justify-between items-center">
          <Brand />
          <div className="flex gap-4 sm:gap-7 text-sm font-medium">
            <a href={github} {...external}>
              GitHub
            </a>
            <a href={linkedin} {...external}>
              LinkedIn
            </a>
            <ResumeLink />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [night, setNight] = useState(false);
  const site = useRef<HTMLElement>(null);
  useEffect(() => {
    try {
      setNight(localStorage.getItem("sahil-theme") === "dark");
    } catch {}
    let disposed = false;
    let clean = () => {};
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
        .then(([{ gsap }, { ScrollTrigger }]) => {
          if (disposed) return;
          gsap.registerPlugin(ScrollTrigger);
          const media = gsap.matchMedia();
          media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
              gsap.to(".mountains", {
                yPercent: 9,
                ease: "none",
                scrollTrigger: {
                  trigger: "#home",
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              });
              gsap.to(".heading-wrap", {
                yPercent: 20,
                opacity: 0.12,
                ease: "none",
                scrollTrigger: {
                  trigger: "#home",
                  start: "top top",
                  end: "65% top",
                  scrub: true,
                },
              });
              gsap.utils
                .toArray<HTMLElement>(".project .window, .split > div, .skill")
                .forEach((el) => {
                  gsap.fromTo(
                    el,
                    { y: 20 },
                    {
                      y: 0,
                      duration: 0.65,
                      ease: "power2.out",
                      scrollTrigger: {
                        trigger: el,
                        start: "top 98%",
                        once: true,
                      },
                    },
                  );
                });
            },
            site,
          );
          clean = () => media.revert();
        })
        .catch(() => {
          /* Content remains available without animations. */
        });
    }
    return () => {
      disposed = true;
      clean();
    };
  }, []);
  function theme() {
    setNight(!night);
    try {
      localStorage.setItem("sahil-theme", night ? "light" : "dark");
    } catch {}
  }
  return (
    <MotionConfig reducedMotion="user">
      <main ref={site} data-theme={night ? "dark" : "light"}>
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:text-black focus:p-3"
        >
          Skip to projects
        </a>
        <section id="home" className="hero scenic" aria-labelledby="name">
          <div className="mountains" aria-hidden="true" />
          <Header night={night} toggle={theme} />
          <div className="heading-wrap">
            <motion.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, ease: [0.17, 0.75, 0.16, 1] }}
            >
              <h1 id="name">Sahil Kumar</h1>
              <p>Full-stack developer at TCS</p>
            </motion.div>
            <motion.div
              className="flex justify-center items-center gap-3 actions"
              initial={{ y: 18 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.09 }}
            >
              <a className="pill primary" href="#projects">
                View projects
              </a>
              <ResumeLink className="pill secondary">
                <FileText size={18} aria-hidden />
              </ResumeLink>
            </motion.div>
          </div>
          <div className="frame hero-foot flex justify-between items-center">
            <Location />
            <div className="flex gap-0.5 sm:gap-3">
              <a aria-label="GitHub" href={github} {...external}>
                <Github size={21} />
              </a>
              <a aria-label="LinkedIn" href={linkedin} {...external}>
                <Linkedin size={21} />
              </a>
              <a aria-label="Email Sahil" href={"mailto:" + email}>
                <Mail size={22} />
              </a>
            </div>
          </div>
        </section>
        <Projects />
        <Background />
        <Contact />
        <ResumePreview />
      </main>
    </MotionConfig>
  );
}
