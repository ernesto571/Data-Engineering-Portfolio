import { useEffect, useRef } from "react"

const Icon = ({ children }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-acc">{children}</svg>

const values = [
  { title: "Understand the Target", text: "Learn how a site really works, down to its private APIs, before writing a single request.", icon: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></> },
  { title: "Built for Scale", text: "Async, high-concurrency scrapers that hold up at thousands of sessions.", icon: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" /> },
  { title: "Clean Data Out", text: "Messy pages in, structured CSV, SQL and warehouse data out.", icon: <><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></> },
  { title: "Reliable Over Time", text: "Retries, monitoring and quick fixes keep scrapers running as sites change.", icon: <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></> },
]

export default function About() {
  const headingRef = useRef(null)
  const cardRefs = useRef([])
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("animate-in"); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.12 })
    if (headingRef.current) observer.observe(headingRef.current)
    cardRefs.current.forEach((el) => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      <div className="grid gap-10 rounded-3xl bg-tint p-8 shadow-sm md:grid-cols-3 md:p-12">
        <div ref={headingRef} className="fade-up"><span className="inline-block rounded-full border border-acc px-4 py-1 text-xs font-semibold text-acc">Philosophy</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight">Build From First Principles</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 md:col-span-2">
          {values.map((v, i) => (
            <div key={v.title} ref={(el) => { cardRefs.current[i] = el }} className="card-anim" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="h-full rounded-2xl bg-bg p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <Icon>{v.icon}</Icon>
                <h3 className="mt-3 font-bold">{v.title}</h3>
                <p className="mt-1 text-sm text-mute">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}