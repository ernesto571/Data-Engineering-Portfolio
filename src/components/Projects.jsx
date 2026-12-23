import { useState, useEffect, useRef } from "react"

const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "md:col-span-2 lg:col-span-2"]

const ghIcon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>

const btn = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition"

const dv = (n) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`
const hw = (path) => `https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/${path}`
const snowflake = "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@latest/light/snowflake-color.png"

const GITHUB = "https://github.com/AdesemoyeRaphael"
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`

// icon: "" = still waiting for a link
const projects = [
  { tag: "Web Scraping", title: "High-Concurrency Async Scraping Engine",
    sub: "Async scraping and automation engine running 4,000 concurrent sessions across a pool of 1,000 rotating ISP proxies. Uses curl_cffi Chrome TLS fingerprint impersonation to get past bot protection, handles waiting-room queues and integrates a CAPTCHA solver. Includes connection-error retry logic and event-loop diagnostics for stable proxies under heavy load, plus a PyQt6 desktop app to launch and monitor thousands of tasks, packaged with PyInstaller and deployed to a Windows VPS.",
    stacks: [{ icon: dv("python"), label: "Python" }, { icon: "", label: "curl_cffi" }, { icon: "", label: "asyncio" }, { icon: dv("qt"), label: "PyQt6" }, { icon: "", label: "PyInstaller" }],
    github: GITHUB, img: U("1558494949-ef010cbdcc31") },

  { tag: "Web Scraping", title: "Event Exhibitor Directory Scraper",
    sub: "Two-stage Scrapy pipeline that runs two spiders in sequence with CrawlerRunner: one crawls the participant directory for profile links, the other extracts each profile's details. Delivered clean CSV datasets of exhibitor profiles to the client (Upwork).",
    stacks: [{ icon: dv("python"), label: "Python" }, { icon: "https://dashboardicons.com/api/icons/external/simpleicons/scrapy/brand.png", label: "Scrapy" }],
    github: GITHUB, img: U("1540575467063-178a50c2df87") },

  { tag: "Browser Automation", title: "Real-Time Browser Extension Task Network",
    sub: "Chrome extension that receives target URLs over a live socket connection and processes them in the browser. Backed by a Node.js/Socket.IO server that distributes URLs round-robin across connected extensions, with disconnect detection and duplicate-delivery prevention. Deployed on Railway with GitHub-based deploys.",
    stacks: [{ icon: dv("javascript"), label: "JavaScript" }, { icon: dv("chrome"), label: "Chrome Extension" }, { icon: dv("nodejs"), label: "Node.js" }, { icon: dv("socketio"), label: "Socket.IO", dark: true }, { icon: hw("webp/railway.webp"), label: "Railway" }],
    github: GITHUB, img: U("1555066931-4365d14bab8c") },

  { tag: "Data & Storage", title: "Automated Market Data Pipeline",
    sub: "Built a daily, idempotent ELT pipeline orchestrating API extraction, S3 landing, and Snowflake loading via staging + MERGE, with automated data quality checks and CI-based testing.",
    stacks: [{ icon: dv("apacheairflow"), label: "Airflow" }, { icon: hw("webp/aws.webp"), label: "AWS S3" }, { icon: snowflake, label: "Snowflake" }],
    github: GITHUB, img: U("1551288049-bebda4e38f71") },

  { tag: "Data & Storage", title: "Real-Time Crypto Trade Pipeline",
    sub: "Built a continuously running streaming pipeline ingesting live trade data via WebSocket, processing with windowed aggregation and watermarking, and loading idempotently into Snowflake.",
    stacks: [{ icon: dv("apachekafka"), label: "Kafka" }, { icon: dv("apachespark"), label: "Spark Streaming" }, { icon: snowflake, label: "Snowflake" }],
    github: GITHUB, img: U("1611974789855-9c2a0a7236a3") },
]

const categories = [
  { label: "All" },
  { label: "Web Scraping" },
  { label: "Browser Automation" },
  { label: "Data & Storage" },
]

function Card({ p }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-soft p-2 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-tint"><img loading="lazy" src={p.img} alt={p.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={(e) => e.currentTarget.remove()} /></div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-bold text-acc">{p.tag}</span>
        <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
        <p className="mt-1 text-sm text-mute">{p.sub}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.stacks.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-1 text-xs font-medium">
              {s.icon && <img src={s.icon} alt="" className={`h-3.5 w-3.5 ${s.dark ? "dark:invert" : ""}`} onError={(e) => e.currentTarget.remove()} />}{s.label}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-2 pt-5">
          <a href={p.github} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line hover:bg-bg`}>{ghIcon}GitHub</a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState("All")
  const [seen, setSeen] = useState(false)
  const headingRef = useRef(null)
  const tabsRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        if (entry.target === gridRef.current) setSeen(true)
        else entry.target.classList.add("animate-in")
        observer.unobserve(entry.target)
      })
    }, { rootMargin: "0px 0px -10% 0px" })
    ;[headingRef, tabsRef, gridRef].forEach((r) => { if (r.current) observer.observe(r.current) })
    return () => observer.disconnect()
  }, [])

  const list = projects.filter((p) => active === "All" || p.tag === active)
  const grid = active === "All" ? "md:grid-cols-2 lg:grid-cols-6" : list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      <div ref={headingRef} className="fade-up text-center"><span className="inline-block rounded-full border border-acc px-4 py-1 text-xs font-semibold text-acc">Portfolio</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">My Recent Work</h2></div>
      <div ref={tabsRef} className="card-anim mx-auto mt-8 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-tint p-1.5 text-sm font-semibold" style={{ transitionDelay: "0.1s" }}>
        {categories.map((c) => (
          <button key={c.label} onClick={() => setActive(c.label)} className={`rounded-full px-2.5 md:px-5 py-2 transition ${active === c.label ? "bg-acc text-black shadow-sm" : "text-mute hover:text-ink"}`}>{c.label}</button>
        ))}
      </div>
      <div ref={gridRef} key={active} className={`mt-8 grid gap-4 ${grid}`}>
        {list.map((p, i) => (
          <div key={p.title} className={`${seen ? "rise" : "opacity-0"} ${active === "All" ? spans[i] : ""}`} style={{ "--d": `${i * 0.08}s` }}><Card p={p} /></div>
        ))}
      </div>
    </section>
  )
}