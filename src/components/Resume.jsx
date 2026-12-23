import { useEffect, useRef, useState } from "react"

const Icon = ({ children, className = "h-5 w-5 text-acc" }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>{children}</svg>

const info = [
  ["Name", "Raphael Adesemoye"],
  ["Role", "Backend Software Engineer · Data Pipeline & Cloud Specialist"],
  ["Email", "adesemoyeraphael@gmail.com"],
  ["Phone", "+234 81 2096 9162"],
  ["Location", "Lagos, Nigeria"],
  ["Experience", "5+ Years"],
  ["Languages", "English (professional proficiency)"],
]

const jobs = [
  {
    date: "Sep 2020 – Present", role: "Software & Data Engineering", company: "Upwork (Freelance) · Remote",
    points: [
      "Top Rated with 100% Job Success across 21 client projects and 800+ hours, delivering end-to-end data extraction and automation solutions for e-commerce, fintech, and SaaS clients using Python, Scrapy, and AWS/GCP.",
      "Engineered automated data pipelines that collect, process, and structure unstructured web data into SQL databases and warehouses, enabling actionable insights for clients.",
      "Reverse-engineered complex websites and APIs to build reliable web scrapers and backend services (Node.js, Python), consistently meeting project specifications and deadlines.",
    ],
    badge: "Top Rated · 100% Job Success",
  },
  {
    date: "May 2022 – Jan 2025", role: "Software Engineering", company: "KnotAPI · Remote",
    points: [
      "Engineered full-stack development of two flagship products (Merchant Site Card Switcher, TransactionsLink) from reverse-engineering to deployment, building automation engines in Python/TypeScript to handle sensitive user sessions and payment data across 100+ merchant platforms.",
      "Automated critical B2B workflows for partner banks and fintechs, enabling automatic card updates and transaction history extraction to eliminate manual processes and reduce checkout friction.",
      "Drove business growth by achieving >99% reliability and securing the first pilot customer for TransactionsLink, establishing a new revenue stream.",
    ],
    badge: ">99% reliability",
  },
  {
    date: "Apr 2021 – Apr 2022", role: "Data Engineering", company: "Millions · Remote",
    points: [
      "Engineered scalable data pipelines to automate the collection and processing of unstructured social media data.",
      "Utilized Python and custom scripting to interface with Instagram, TikTok, and Twitter APIs.",
      "Eliminated manual data gathering, providing the company with a continuous, automated feed of critical social media data for the first time.",
    ],
    badge: "First continuous data feed at the company",
  },
]

const education = [{ date: "Aug 2025", title: "Bachelor’s Degree, Computer Science", place: "Osun State University, Osogbo, Osun" }]

const tabNames = ["About Me", "Experience", "Education"]

export default function Resume() {
  const [tab, setTab] = useState("About Me")
  const headingRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("animate-in"); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.12 })
    if (headingRef.current) observer.observe(headingRef.current)
    // re-observe the cards every time the tab changes
    panelRef.current?.querySelectorAll(".card-anim").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [tab])

  const card = "h-full rounded-2xl border border-line bg-bg p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"

  return (
    <section id="resume" className="scroll-mt-24 bg-soft py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headingRef} className="fade-up text-center">
          <span className="inline-block rounded-full border border-acc px-4 py-1 text-xs font-semibold text-acc">Résumé</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">My Resume</h2>
        </div>

        <div role="tablist" className="mx-auto mt-8 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-tint p-1.5 text-sm font-semibold">
          {tabNames.map((k) => (
            <button key={k} role="tab" aria-selected={k === tab} onClick={() => setTab(k)}
              className={`rounded-full px-6 py-2 transition ${k === tab ? "bg-acc text-black shadow-sm" : "text-mute hover:text-ink"}`}>{k}</button>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <div ref={panelRef} key={tab} className="min-h-[22rem]">
            {tab === "About Me" && (
              <div className="card-anim">
                <h3 className="text-xl font-bold">Backend Software Engineering | Data Pipeline &amp; Cloud Specialist</h3>
                <p className="mt-3 text-sm text-mute">Backend software engineer and data pipeline and cloud specialist with 5+ years building backend services, automation engines and data pipelines for fintech, e-commerce, social media and SaaS clients. I reverse-engineer websites and private APIs, get past bot protection with TLS fingerprint impersonation and rotating proxy pools, and run high-concurrency async scrapers at thousands of concurrent sessions. I deliver clean, structured data into CSV, SQL databases and cloud warehouses.</p>
                <dl className="mt-6 space-y-2.5 text-sm">
                  {info.map(([k, v]) => (
                    <div key={k} className="flex gap-4"><dt className="w-28 shrink-0 font-semibold">{k}</dt><dd className="text-mute">{v}</dd></div>
                  ))}
                </dl>
              </div>
            )}

            {tab === "Experience" && (
              <div className="space-y-3">
                {jobs.map((j, i) => (
                  <div key={j.company} className="card-anim" style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className={card}>
                      <p className="text-xs font-semibold text-mute">{j.date}</p>
                      <h3 className="mt-1 font-bold">{j.role} <span className="font-medium text-mute">· {j.company}</span></h3>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-mute">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                      {j.badge && (
                        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-acc px-3 py-1 text-xs font-bold text-black">
                          <Icon className="h-3.5 w-3.5"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></Icon>{j.badge}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "Education" && (
              <div className="space-y-3">
                {education.map((e, i) => (
                  <div key={e.title} className="card-anim" style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className={card}>
                      <p className="text-xs font-semibold text-mute">{e.date}</p>
                      <h3 className="mt-1 font-bold">{e.title}</h3>
                      <p className="mt-1 text-sm text-mute">{e.place}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mx-auto w-full max-w-sm rounded-3xl bg-tint p-2 shadow-md">
            <svg viewBox="0 0 400 500" role="img" aria-label="Developer desk illustration" className="block aspect-[4/5] w-full rounded-2xl">
              <rect width="400" height="500" fill="#F8E6D2" />
              <circle cx="290" cy="130" r="105" fill="#F2B97A" />
              <rect x="56" y="150" width="288" height="190" rx="16" fill="#1a1a1a" />
              <circle cx="80" cy="172" r="5" fill="#F2B97A" /><circle cx="96" cy="172" r="5" fill="#F8E6D2" /><circle cx="112" cy="172" r="5" fill="#8a8178" />
              <rect x="80" y="204" width="100" height="10" rx="5" fill="#F2B97A" /><rect x="192" y="204" width="90" height="10" rx="5" fill="#f5ede4" />
              <rect x="80" y="228" width="60" height="10" rx="5" fill="#8a8178" /><rect x="150" y="228" width="130" height="10" rx="5" fill="#F2B97A" />
              <rect x="104" y="252" width="110" height="10" rx="5" fill="#f5ede4" /><rect x="226" y="252" width="64" height="10" rx="5" fill="#8a8178" />
              <rect x="104" y="276" width="120" height="10" rx="5" fill="#F2B97A" />
              <rect x="80" y="300" width="56" height="10" rx="5" fill="#f5ede4" /><rect x="148" y="300" width="90" height="10" rx="5" fill="#8a8178" />
              <rect x="30" y="340" width="340" height="16" rx="8" fill="#2f2f2f" />
              <rect x="0" y="356" width="400" height="144" fill="#FFF9F4" /><rect x="0" y="356" width="400" height="4" fill="#E8D5C0" />
              <path d="M78 380q-8-12 0-22M98 380q-8-12 0-22" fill="none" stroke="#1a1a1a" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
              <rect x="60" y="392" width="58" height="64" rx="12" fill="#F2B97A" /><path d="M118 408h6a14 14 0 0 1 0 28h-6" fill="none" stroke="#F2B97A" strokeWidth="8" />
              <rect x="150" y="398" width="100" height="70" rx="8" fill="#1a1a1a" />
              <rect x="162" y="412" width="48" height="8" rx="4" fill="#F2B97A" /><rect x="162" y="430" width="76" height="6" rx="3" fill="#8a8178" /><rect x="162" y="444" width="56" height="6" rx="3" fill="#8a8178" />
              <path d="M290 430h60l-8 50h-44z" fill="#1a1a1a" /><path d="M320 430c-30-10-34-46-20-62 22 12 28 40 20 62z" fill="#F2B97A" /><path d="M320 430c24-8 40-40 28-66-24 8-34 36-28 66z" fill="#1a1a1a" />
              <g className="float"><rect x="244" y="118" width="112" height="60" rx="14" fill="#fff" /><text x="300" y="158" fontFamily="sans-serif" fontSize="30" fontWeight="800" textAnchor="middle" fill="#1a1a1a">&lt;/&gt;</text></g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}