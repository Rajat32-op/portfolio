import React, { useEffect, useState } from "react";

/* ========
   DATA
======== */

const projects = [
  {
    number: "01",
    title: "Layer 4 TCP Load Balancer",
    type: "SYSTEMS",
    description:
      "An event-driven Layer 4 TCP load balancer built with non-blocking sockets and epoll.",
    tech: ["C++", "TCP", "epoll", "Docker"],
    points: [
      "Round Robin, Least Connections & Weighted Round Robin",
      "Automatic backend health checks and recovery",
      "Partial I/O buffering and connection management",
      "Structured logging, metrics endpoint & Docker deployment",
    ],
    gradient: "from-violet-500 via-purple-500 to-cyan-400",
    github: "https://github.com/Rajat32-op/load-balancer",
  },

  {
    number: "02",
    title: "OS Performance & Energy Management",
    type: "SYSTEMS + ML",
    description:
      "A Linux framework that monitors runtime system behaviour and dynamically modifies kernel policies using reinforcement learning.",
    tech: ["C++", "Linux", "RAPL", "RL"],
    points: [
      "Monitors CPU, IPC, temperature, I/O wait & power",
      "RL agent adapts kernel policies across workloads",
      "~10% reduction in power consumption",
      "Latency maintained within ~2%",
    ],
    gradient: "from-cyan-400 via-blue-500 to-violet-500",
    github: "https://github.com/Rajat32-op/os-project",
  },

  {
    number: "03",
    title: "Intellecta",
    type: "FULL STACK",
    description:
      "A developer-focused social platform with real-time communication, code sharing and social networking.",
    tech: ["React", "Node.js", "MongoDB", "Socket.IO"],
    points: [
      "Authentication, posts, comments, likes & friend requests",
      "One-to-one and group messaging",
      "Syntax-highlighted code sharing",
      "Secure APIs for feeds, search and social interactions",
    ],
    gradient: "from-pink-500 via-rose-500 to-orange-400",
    github: "https://github.com/Rajat32-op/intellecta",
    live: "https://the-intellecta.netlify.app/",
  },

  {
    number: "04",
    title: "AI Resume Ranking System",
    type: "AI / INFORMATION RETRIEVAL",
    description:
      "A multi-stage resume retrieval and ranking pipeline combining semantic search, lexical retrieval and cross-encoder reranking.",
    tech: ["Python", "BGE", "BM25", "Cross-Encoder"],
    points: [
      "Combines BGE embeddings, BM25 & structured scoring",
      "Cross-encoder reranking of top 100 candidates",
      "100K pre-indexed resumes in under 5 minutes on CPU",
      "Fuses semantic, lexical and structured signals",
    ],
    gradient: "from-amber-400 via-orange-500 to-pink-500",
  },

  {
    number: "05",
    title: "Natural Language Video Investigation",
    type: "COMPUTER VISION",
    description:
      "A semantic video retrieval system that finds relevant timestamps from natural-language queries.",
    tech: ["Python", "YOLO", "CLIP", "FAISS", "VideoMAE"],
    points: [
      "YOLO + ByteTrack for detection and tracking",
      "CLIP embeddings with FAISS vector search",
      "VideoMAE for action recognition",
      "Multi-stage indexing pipeline for long-form video",
    ],
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
  },
];

const skills = [
  {
    title: "Languages",
    color: "violet",
    items: ["C", "C++", "Python", "JavaScript", "Go", "SQL"],
  },
  {
    title: "Systems & Backend",
    color: "cyan",
    items: [
      "Linux",
      "Docker",
      "Git",
      "REST APIs",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    title: "AI / ML",
    color: "pink",
    items: [
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "FAISS",
      "YOLO",
      "ByteTrack",
    ],
  },
  {
    title: "Information Retrieval",
    color: "amber",
    items: [
      "Semantic Search",
      "Vector Search",
      "BM25",
      "Cross-Encoder",
      "BGE",
    ],
  },
];

const achievements = [
  {
    number: "1500",
    prefix: "TOP ",
    suffix: "",
    text: "Google Big Code 2026",
  },
  {
    number: "8",
    prefix: "TOP ",
    suffix: "%",
    text: "AlgoUniversity Fellowship",
  },
  {
    number: "1938",
    prefix: "",
    suffix: "",
    text: "LeetCode · Top 3.6%",
  },
  {
    number: "1568",
    prefix: "",
    suffix: "",
    text: "Codeforces · Specialist",
  },
];

/* ========
   ICONS
======== */

function ArrowIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.18c-3.22.7-3.9-1.38-3.9-1.38-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.41-1.26.74-1.55-2.57-.29-5.27-1.29-5.27-5.73 0-1.27.45-2.31 1.19-3.12-.12-.3-.52-1.5.11-3.13 0 0 .97-.31 3.17 1.19a11 11 0 0 1 5.77 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.63.23 2.83.11 3.13.74.81 1.19 1.85 1.19 3.12 0 4.45-2.71 5.43-5.29 5.72.42.36.79 1.08.79 2.17v3.22c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/* ========
   SCROLL REVEAL
======== */

function Reveal({ children, className = "", delay = 0 }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ========
   PROJECT CARD
======== */

function ProjectCard({ project, index }) {
  return (
    <article
      className="
        project-card
        group
        relative
        overflow-hidden
        rounded-3xl
        border border-white/10
        bg-white/[0.045]
        p-6
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-white/20
        hover:bg-white/[0.075]
        hover:shadow-2xl
        sm:p-8
      "
    >
      {/* Gradient glow */}
      <div
        className={`absolute -right-24 -top-24 h-52 w-52 rounded-full bg-gradient-to-br ${project.gradient} opacity-10 blur-3xl transition duration-700 group-hover:opacity-30 group-hover:scale-150`}
      />

      {/* Top line */}
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-xs text-white/30">
          {project.number}
        </span>

        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-white/50">
          {project.type}
        </span>
      </div>

      {/* Animated colored line */}
      <div
        className={`relative mt-7 h-[2px] w-12 rounded-full bg-gradient-to-r ${project.gradient} transition-all duration-500 group-hover:w-24`}
      />

      <div className="relative mt-6">
        <h3 className="text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-200 sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
          {project.description}
        </p>

        <ul className="mt-6 space-y-2.5">
          {project.points.map((point) => (
            <li
              key={point}
              className="flex gap-3 text-sm leading-6 text-white/50"
            >
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((tech, i) => (
            <span
              key={tech}
              className="
                rounded-lg
                border border-white/10
                bg-black/20
                px-3 py-1.5
                text-xs
                text-white/50
                transition-all duration-300
                hover:-translate-y-1
                hover:border-cyan-400/40
                hover:bg-cyan-400/10
                hover:text-cyan-200
              "
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex gap-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              className="inline-flex items-center gap-2 text-sm text-white/60 transition-all duration-300 hover:gap-3 hover:text-white"
            >
              <GithubIcon />
              GitHub
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              className="inline-flex items-center gap-1 text-sm text-white/60 transition-all duration-300 hover:gap-2 hover:text-cyan-300"
            >
              Live
              <ArrowIcon />
            </a>
          )}
        </div>
      </div>

      {/* Bottom hover glow */}
      <div
        className={`absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r ${project.gradient} transition-all duration-700 group-hover:w-full`}
      />
    </article>
  );
}

/* ========
   APP
======== */

export default function App() {
  return (
    <>
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #070711;
        }

        ::selection {
          background: rgba(167, 139, 250, 0.35);
          color: white;
        }

        /* Background aurora */
        .aurora {
          animation: auroraMove 12s ease-in-out infinite alternate;
        }

        .aurora-2 {
          animation: auroraMove2 15s ease-in-out infinite alternate;
        }

        @keyframes auroraMove {
          0% {
            transform: translate(-10%, -10%) scale(1);
          }
          50% {
            transform: translate(15%, 10%) scale(1.15);
          }
          100% {
            transform: translate(-5%, 20%) scale(1);
          }
        }

        @keyframes auroraMove2 {
          0% {
            transform: translate(15%, 10%) scale(1.1);
          }
          50% {
            transform: translate(-10%, -10%) scale(0.9);
          }
          100% {
            transform: translate(10%, 20%) scale(1.2);
          }
        }

        /* Hero entrance */
        .hero-title {
          animation: heroTitle 1s cubic-bezier(.16,1,.3,1) forwards;
        }

        .hero-subtitle {
          animation: heroSubtitle 1s .2s cubic-bezier(.16,1,.3,1) both;
        }

        .hero-buttons {
          animation: heroSubtitle 1s .35s cubic-bezier(.16,1,.3,1) both;
        }

        @keyframes heroTitle {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroSubtitle {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Floating badges */
        .float-1 {
          animation: float1 5s ease-in-out infinite;
        }

        .float-2 {
          animation: float2 6s ease-in-out infinite;
        }

        @keyframes float1 {
          0%,100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-12px) rotate(2deg); }
        }

        @keyframes float2 {
          0%,100% { transform: translateY(0) rotate(2deg); }
          50% { transform: translateY(10px) rotate(-2deg); }
        }

        /* Scroll reveal */
        .reveal {
          opacity: 0;
          transform: translateY(35px);
          transition:
            opacity .8s cubic-bezier(.16,1,.3,1),
            transform .8s cubic-bezier(.16,1,.3,1);
        }

        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Marquee */
        .marquee {
          animation: marquee 24s linear infinite;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        /* Rotating ring */
        .spin-slow {
          animation: spinSlow 18s linear infinite;
        }

        @keyframes spinSlow {
          to {
            transform: rotate(360deg);
          }
        }

        /* Gradient text */
        .gradient-text {
          background: linear-gradient(
            100deg,
            #a78bfa 0%,
            #22d3ee 40%,
            #fb7185 75%,
            #fbbf24 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% 200%;
          animation: gradientShift 7s ease infinite;
        }

        @keyframes gradientShift {
          0%,100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        /* Moving grid */
        .grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent);
        }

        /* Card shine */
        .project-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            transparent 30%,
            rgba(255,255,255,.06) 50%,
            transparent 70%
          );
          transform: translateX(-120%);
          transition: transform .8s ease;
          pointer-events: none;
        }

        .project-card:hover::before {
          transform: translateX(120%);
        }

        /* Reduce motion */
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="min-h-screen overflow-hidden bg-[#070711] text-white">
        {/* 
            BACKGROUND
         */}

        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="grid-bg absolute inset-0 h-[70vh]" />

          <div className="aurora absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />

          <div className="aurora-2 absolute right-[-200px] top-[20%] h-[550px] w-[550px] rounded-full bg-cyan-500/10 blur-[130px]" />

          <div className="absolute bottom-[10%] left-[30%] h-[400px] w-[400px] rounded-full bg-pink-500/5 blur-[120px]" />
        </div>

        {/* 
            NAVBAR
         */}

        <header className="fixed left-0 right-0 top-0 z-50">
          <nav className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#0c0c18]/75 px-5 py-3 backdrop-blur-xl shadow-2xl shadow-black/20">
            <a
              href="#home"
              className="group flex items-center gap-2 font-mono text-sm font-bold"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-xs shadow-lg shadow-violet-500/20 transition-transform duration-300 group-hover:rotate-12">
                RH
              </span>
              <span className="hidden text-white/70 sm:block">
                rajat.dev
              </span>
            </a>

            <div className="hidden items-center gap-7 text-xs text-white/50 md:flex">
              {["Work", "Experience", "Skills", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative transition-colors duration-300 hover:text-white"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 hover:w-full" />
                </a>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1-3XBJnjkQqOezyviJm4DSwraXVen2VMy/view?usp=sharing"
              className="
                group
                rounded-xl
                border border-white/10
                bg-white/5
                px-4 py-2
                text-xs font-medium
                text-white/80
                transition-all duration-300
                hover:border-cyan-400/40
                hover:bg-cyan-400/10
                hover:text-cyan-200
              "
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </nav>
        </header>

        <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          {/* 
              HERO
           */}

          <section
            id="home"
            className="relative flex min-h-screen items-center pt-24"
          >
            {/* Decorative ring */}
            <div className="spin-slow pointer-events-none absolute right-[5%] top-[22%] hidden h-52 w-52 rounded-full border border-dashed border-violet-400/20 lg:block">
              <div className="absolute -left-2 top-1/2 h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_20px_#a78bfa]" />
            </div>

            <div className="w-full py-24">
              <div className="mb-7 hero-subtitle flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                </span>

                <span className="font-mono text-lg tracking-[0.18em] text-white">
                  SOFTWARE ENGINEER · IIT HYDERABAD
                </span>
              </div>

              <div className="relative">
                <h1 className="hero-title max-w-5xl text-[clamp(4rem,11vw,9rem)] font-bold leading-[0.83] tracking-[-0.065em]">
                  <span className="block">Rajat</span>

                  <span className="gradient-text">Hegde.</span>
                </h1>

                {/* Floating tags */}
                <div className="float-1 absolute right-[8%] top-[15%] hidden rounded-2xl border border-violet-400/20 bg-violet-400/10 px-4 py-3 backdrop-blur-xl lg:block">
                  <span className="font-mono text-[10px] text-violet-200">
                    C++ / SYSTEMS
                  </span>
                </div>

                <div className="float-2 absolute right-[15%] top-[55%] hidden rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 backdrop-blur-xl lg:block">
                  <span className="font-mono text-[10px] text-cyan-200">
                    AI / ML
                  </span>
                </div>
              </div>

              <p className="hero-subtitle mt-10 max-w-2xl text-lg leading-8 text-white/50 sm:text-xl">
                I build{" "}
                <span className="text-white/80">
                  systems, backend applications and ML pipelines
                </span>{" "}
                - from Linux kernel-level optimization to real-time web
                applications.
              </p>

              <div className="hero-buttons mt-9 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="
                    group
                    inline-flex items-center gap-2
                    rounded-xl
                    bg-gradient-to-r from-violet-500 to-cyan-500
                    px-5 py-3
                    text-sm font-semibold
                    shadow-xl shadow-violet-500/20
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:shadow-2xl hover:shadow-cyan-500/20
                  "
                >
                  Explore my work
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

                <a
                  href="mailto:co24btech11020@iith.ac.in"
                  className="
                    inline-flex items-center gap-2
                    rounded-xl
                    border border-white/10
                    bg-white/5
                    px-5 py-3
                    text-sm font-medium
                    text-white/70
                    backdrop-blur
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-white/20
                    hover:bg-white/10
                    hover:text-white
                  "
                >
                  <MailIcon />
                  Get in touch
                </a>
              </div>

              {/* Stats */}
              <div className="mt-20 grid grid-cols-2 border-y border-white/10 sm:grid-cols-4">
                {[
                  ["8.8", "CGPA"],
                  ["1938", "LEETCODE"],
                  ["1568", "CODEFORCES"],
                  ["TOP 1500", "BIG CODE"],
                ].map(([value, label], index) => (
                  <div
                    key={label}
                    className={`group border-white/10 py-6 ${
                      index !== 3 ? "sm:border-r" : ""
                    } ${index % 2 === 0 ? "border-r" : ""}`}
                  >
                    <div className="font-mono text-[10px] tracking-[0.15em] text-white/30">
                      {label}
                    </div>

                    <div className="mt-2 text-xl font-semibold transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-300">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 
              MARQUEE
           */}

          <div className="relative -mx-5 overflow-hidden border-y border-white/10 py-5 sm:-mx-8">
            <div className="marquee flex w-max gap-8 whitespace-nowrap">
              {[...Array(2)].map((_, repeat) => (
                <div
                  key={repeat}
                  className="flex items-center gap-8"
                >
                  {[
                    "C++",
                    "LINUX",
                    "REACT",
                    "DOCKER",
                    "MACHINE LEARNING",
                    "SYSTEMS",
                    "POSTGRESQL",
                    "PYTHON",
                    "INFORMATION RETRIEVAL",
                  ].map((item) => (
                    <React.Fragment key={item}>
                      <span className="font-mono text-xs tracking-[0.18em] text-white/25">
                        {item}
                      </span>
                      <span className="text-cyan-400/50">✦</span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* 
              WORK
           */}

          <section id="work" className="scroll-mt-28 py-32">
            <Reveal>
              <div className="mb-14">
                <div className="mb-4 font-mono text-xs tracking-[0.2em] text-cyan-400">
                  01 / SELECTED WORK
                </div>

                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
                    Things I've{" "}
                    <span className="gradient-text">built.</span>
                  </h2>

                  <p className="max-w-sm text-sm leading-6 text-white/40">
                    Systems, full-stack applications and ML projects built
                    around real technical problems.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-5">
              {projects.map((project, index) => (
                <Reveal key={project.number} delay={index * 80}>
                  <ProjectCard project={project} index={index} />
                </Reveal>
              ))}
            </div>
          </section>

          {/* 
              EXPERIENCE
           */}

          <section
            id="experience"
            className="scroll-mt-28 border-t border-white/10 py-32"
          >
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
                <div>
                  <div className="font-mono text-xs tracking-[0.2em] text-pink-400">
                    02 / EXPERIENCE
                  </div>
                </div>

                <div>
                  <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-7 backdrop-blur-xl sm:p-10">
                    <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-pink-500/10 blur-[90px]" />

                    <div className="relative flex flex-col justify-between gap-6 sm:flex-row">
                      <div>
                        <div className="font-mono text-xs tracking-[0.15em] text-pink-400">
                          WEB DEVELOPMENT INTERN
                        </div>

                        <h3 className="mt-3 text-3xl font-bold">
                          Eventzx
                        </h3>
                      </div>

                      <div className="font-mono text-xs text-white/30">
                        DEC 2025 — JAN 2026
                      </div>
                    </div>

                    <p className="relative mt-7 max-w-2xl text-sm leading-7 text-white/50">
                      Developed and deployed two full-stack web applications
                      using React, Supabase and Vercel with a shared
                      architecture.
                    </p>

                    <div className="relative mt-7 grid gap-3 sm:grid-cols-2">
                      {[
                        "Authentication & friend management",
                        "One-to-one & group messaging",
                        "Communities & opportunity posting",
                        "Shared frontend & backend architecture",
                      ].map((item) => (
                        <div
                          key={item}
                          className="rounded-xl border border-white/10 bg-black/10 p-4 text-sm text-white/55 transition-all duration-300 hover:border-pink-400/30 hover:bg-pink-400/5 hover:text-white/80"
                        >
                          <span className="mr-2 text-pink-400">✦</span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06]">
                      <div className="font-mono text-[10px] text-white/30">
                        JUN 2025 — MAY 2026
                      </div>
                      <h4 className="mt-3 font-semibold">
                        Core Member · Lambda
                      </h4>
                      <p className="mt-2 text-sm text-white/40">
                        Software Development Club
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06]">
                      <div className="font-mono text-[10px] text-white/30">
                        JUN 2025 — MAY 2026
                      </div>
                      <h4 className="mt-3 font-semibold">
                        Web Domain Coordinator · FCC
                      </h4>
                      <p className="mt-2 text-sm text-white/40">
                        Finance & Consulting Club
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* 
              SKILLS
           */}

          <section
            id="skills"
            className="scroll-mt-28 border-t border-white/10 py-32"
          >
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
                <div>
                  <div className="font-mono text-xs tracking-[0.2em] text-violet-400">
                    03 / TOOLKIT
                  </div>
                </div>

                <div>
                  <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
                    My <span className="gradient-text">stack.</span>
                  </h2>

                  <div className="mt-12 grid gap-5 sm:grid-cols-2">
                    {skills.map((group) => (
                      <div
                        key={group.title}
                        className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.055]"
                      >
                        <h3 className="text-sm font-semibold text-white/80">
                          {group.title}
                        </h3>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/45 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-400/10 hover:text-violet-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* 
              ACHIEVEMENTS
           */}

          <section className="border-t border-white/10 py-32">
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
                <div>
                  <div className="font-mono text-xs tracking-[0.2em] text-amber-400">
                    04 / ACHIEVEMENTS
                  </div>
                </div>

                <div>
                  <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
                    Numbers that{" "}
                    <span className="gradient-text">matter.</span>
                  </h2>

                  <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {achievements.map((item, index) => (
                      <div
                        key={item.text}
                        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/20 hover:bg-amber-400/[0.04]"
                      >
                        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-400/10 blur-2xl transition-all duration-500 group-hover:scale-150" />

                        <div className="relative">
                          <div className="font-mono text-3xl font-bold text-white transition-colors group-hover:text-amber-300">
                            {item.prefix}
                            {item.number}
                            {item.suffix}
                          </div>

                          <p className="mt-3 text-xs leading-5 text-white/35">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* 
              EDUCATION
           */}

          <section className="border-t border-white/10 py-32">
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
                <div>
                  <div className="font-mono text-xs tracking-[0.2em] text-emerald-400">
                    05 / EDUCATION
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-10">
                  <div className="flex flex-col justify-between gap-5 sm:flex-row">
                    <div>
                      <h2 className="text-3xl font-bold">
                        IIT Hyderabad
                      </h2>

                      <p className="mt-2 text-white/40">
                        B.Tech · Computational Engineering
                      </p>
                    </div>

                    <div className="font-mono text-xs text-white/30">
                      2024 — 2028
                    </div>
                  </div>

                  <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.15em] text-white/30">
                        CGPA
                      </div>

                      <div className="mt-2 text-5xl font-bold gradient-text">
                        8.8
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] tracking-[0.15em] text-white/30">
                        RELEVANT COURSEWORK
                      </div>

                      <p className="mt-3 text-sm leading-7 text-white/40">
                        Data Structures & Applications · Operating Systems I &
                        II · Intro to Programming · Digital Circuits · Intro
                        to HDL · Probability · Linear Algebra
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* 
              CONTACT
           */}

          <section
            id="contact"
            className="scroll-mt-28 border-t border-white/10 py-32"
          >
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 p-8 sm:p-14">
                <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-[100px]" />

                <div className="relative">
                  <div className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                    06 / CONTACT
                  </div>

                  <h2 className="mt-6 max-w-4xl text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
                    Let's build something{" "}
                    <span className="gradient-text">interesting.</span>
                  </h2>

                  <p className="mt-7 max-w-xl text-base leading-7 text-white/45">
                    Interested in software engineering, systems, backend
                    development, full-stack applications and machine
                    learning.
                  </p>

                  <div className="mt-9 flex flex-wrap gap-3">
                    <a
                      href="mailto:rajathegde2006@gmail.com"
                      target="_blank"
                      className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-xl hover:shadow-cyan-400/20"
                    >
                      <MailIcon />
                      Email me
                    </a>

                    <a
                      href="https://github.com/Rajat32-op"
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white"
                    >
                      <GithubIcon />
                      GitHub
                    </a>

                    <a
                      href="https://www.linkedin.com/in/rajat-hegde-b94864311/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white"
                    >
                      LinkedIn
                      <ArrowIcon />
                    </a>

                    <a
                      href="https://drive.google.com/file/d/1-3XBJnjkQqOezyviJm4DSwraXVen2VMy/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 hover:text-white"
                    >
                      Resume
                      <ArrowIcon />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>

        {/* 
            FOOTER
         */}

        <footer className="relative z-10 border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-xs text-white/25 sm:flex-row sm:px-8">
            <span>© 2026 Rajat Hegde</span>

            <span className="font-mono">
              React · Tailwind · Built with curiosity
            </span>
          </div>
        </footer>
      </div>
    </>
  );
}