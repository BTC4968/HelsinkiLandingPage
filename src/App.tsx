import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

const CONTACT = {
  email: 'er@kensingtonadv.com',
  phoneFi: '+358 40 768 66 07',
  phoneIntl: '+7 919 768 79 77',
  web: 'www.kens-adv.com',
} as const

type StatItem = {
  target: number
  label: string
  suffix: string
  prefix?: string
  unit?: string
}

const STATS: readonly StatItem[] = [
  { target: 6, prefix: '$', unit: 'B', suffix: '+', label: 'Investment volume advised' },
  { target: 25, suffix: '+', label: 'Years senior expertise' },
  { target: 85, suffix: '+', label: 'Completed projects' },
  { target: 12, suffix: '+', label: 'Active countries' },
]

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

function useCountUp(end: number, active: boolean, durationMs: number, delayMs: number) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) {
      setValue(0)
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end)
      return
    }

    let raf = 0
    const startAt = performance.now() + delayMs

    const tick = (now: number) => {
      if (now < startAt) {
        raf = requestAnimationFrame(tick)
        return
      }
      const elapsed = now - startAt
      const t = Math.min(1, elapsed / durationMs)
      setValue(Math.round(easeOutCubic(t) * end))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, end, durationMs, delayMs])

  return value
}

function HeroStats() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActive(true)
      },
      { threshold: 0.35, rootMargin: '0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const durationMs = 1600

  return (
    <div
      ref={rootRef}
      className="mt-16 grid grid-cols-2 gap-y-10 border-t border-neutral-200 pt-12 md:grid-cols-4 md:gap-y-0"
    >
      {STATS.map((s, i) => (
        <StatFigure key={s.label} stat={s} index={i} active={active} durationMs={durationMs} />
      ))}
    </div>
  )
}

function StatFigure({
  stat,
  index,
  active,
  durationMs,
}: {
  stat: StatItem
  index: number
  active: boolean
  durationMs: number
}) {
  const delayMs = index * 90
  const n = useCountUp(stat.target, active, durationMs, delayMs)
  const display = `${stat.prefix ?? ''}${n}${stat.unit ?? ''}${stat.suffix}`

  return (
    <div
      className={`flex flex-col items-center text-center md:px-4 ${index > 0 ? 'md:border-l md:border-neutral-200' : ''}`}
    >
      <p className="font-serif text-3xl font-medium tabular-nums text-brand sm:text-4xl">{display}</p>
      <p className="mt-2 max-w-[12rem] text-[10px] font-semibold uppercase leading-snug tracking-[0.2em] text-neutral-500">
        {stat.label}
      </p>
    </div>
  )
}

const SERVICES = [
  {
    n: '01',
    title: 'Hotel Operator Search & Selection',
    body: 'Shortlisting and negotiation of international hotel brands. LOI delivery for premium, upscale, and midscale properties.',
  },
  {
    n: '02',
    title: 'Development Strategy & Feasibility',
    body: 'Concept development, HBU analysis, feasibility studies, and business planning to CCIM, RICS, and BOMA standards.',
  },
  {
    n: '03',
    title: 'Investment & Capital',
    body: 'Equity and debt financing, deal structuring, real estate fund management, and capital markets advisory.',
  },
  {
    n: '04',
    title: 'Wellness & SPA Advisory',
    body: 'Operator acquisition for wellness resorts, medical SPA, balneological clusters, and thalasso complexes.',
  },
  {
    n: '05',
    title: 'Asset Management',
    body: 'Portfolio management across Russia, CIS, Europe, and Asia — financial planning and risk analysis.',
  },
  {
    n: '06',
    title: 'Mixed-Use Development',
    body: 'Full project management of hotels, retail, wellness, and residential — budgeting and contractor management.',
  },
] as const

const GEO_TAGS = [
  'GEORGIA',
  'EUROPE',
  'RUSSIA & CIS',
  'SOUTHEAST ASIA',
  'FINLAND',
] as const

const CAREER = [
  {
    company: 'Cushman & Wakefield',
    role: 'Director & Partner, Advisory — tripled revenue in 3 years, 85+ projects, $6B+ investment volume, topfee earner (×3)',
  },
  {
    company: 'Colliers International',
    role: 'Head of Advisory — led 16-person department, built hotel operator search practice, doubled team',
  },
  {
    company: 'Accent REIM',
    role: 'Fund Manager, Hospitality & Residential — $120M equity portfolio, $250M pipeline',
  },
  {
    company: 'Kensington Advisors',
    role: 'Founder & General Director — global boutique advisory, Helsinki registered, active since 2014',
  },
] as const

/** Replace entries with your published track record. */
const TRACK_RECORD = [
  {
    tag: 'GEORGIA · TBILISI',
    name: 'Melikishvili City Hotel',
    desc: 'Premium/upscale hotel operator search & LOI. Near-complete property',
  },
  {
    tag: 'GEORGIA · TBILISI SEA',
    name: 'Promenade Resort',
    desc: 'International operator acquisition for lakeside resort. Midscale and above.',
  },
  {
    tag: 'GEORGIA',
    name: 'Sairme Thermal Resorts',
    desc: 'SPA complex concept & international operator. Strategic advisory with Ensana Hotels (2025).',
  },
  {
    tag: 'GEORGIA',
    name: 'Tskaltubo Balneological Cluster',
    desc: 'Hotels, health facilities, wellness/SPA infrastructure. Fund raising.',
  },
  {
    tag: 'GEORGIA · TBILISI',
    name: 'Tbilisi Balneological Resort',
    desc: 'Luxury SPA complex concept. Hotel and SPA operator acquisition.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CROATIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
  {
    tag: 'CAMBODIA',
    name: 'Koh Pu Island Resort',
    desc: '4 hotels, branded SPA, casino & marina. Ritz-Carlton Reserve, Las Vegas Sands.',
  },
] as const

const CLIENTS = [
  'Hyatt International',
  'Starwood Hotels',
  'Hilton',
  'Marriott',
  'Ritz-Carlton Reserve',
  'Ensana Hotels',
  'Interstate Hotels',
  'Las Vegas Sands',
  'Sberbank',
  'Gazprombank',
  'IKEA',
  'YIT',
  'IFD Kapital',
  'UGMK Group',
  'Sun International',
  'Ramo Group',
] as const

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
      <span className="h-px w-8 bg-brand" aria-hidden />
      {children}
    </p>
  )
}

export default function App() {
  return (
    <div className="min-h-svh bg-white text-ink antialiased">
      {/* Block 1 — Top bar */}
      <header className="bg-brand text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span className="font-semibold uppercase tracking-[0.12em]">Kensington Advisors</span>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 normal-case tracking-normal text-white/95">
            <a className="hover:underline" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <span className="text-white/50" aria-hidden>
              ·
            </span>
            <a className="hover:underline" href={`tel:${CONTACT.phoneFi.replace(/\s/g, '')}`}>
              {CONTACT.phoneFi}
            </a>
            <span className="text-white/50" aria-hidden>
              ·
            </span>
            <a className="hover:underline" href={`https://${CONTACT.web}`} target="_blank" rel="noreferrer">
              {CONTACT.web}
            </a>
            <span className="hidden text-white/50 sm:inline" aria-hidden>
              ·
            </span>
            <span className="text-white/90 sm:pl-0">Helsinki</span>
          </div>
        </div>
      </header>

      <main>
        {/* Block 2 — Logo & tagline */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <div className="font-sans text-3xl font-bold uppercase tracking-[0.08em] text-ink sm:text-4xl md:text-5xl">
              Kensington{' '}
              <span className="font-serif font-normal tracking-normal text-brand">Advisors</span>
            </div>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.28em] text-neutral-500">
              Global real estate advisory · Helsinki · Tbilisi
            </p>
          </div>
        </section>

        {/* Blocks 3–5 — Hero */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <Eyebrow>Where Capital Meets Strategic Vision</Eyebrow>
            <h1 className="max-w-4xl font-serif text-4xl font-normal leading-[1.12] text-ink sm:text-5xl md:text-6xl">
              Full-Service Advisory
              <br />
              <span className="text-brand">for Hospitality &amp; Wellness</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-700 sm:text-xl">
              Boutique international advisory firm specializing in hotel operator search, concept development,
              feasibility studies, investment structuring, and wellness/SPA advisory — from concept through to
              signed management agreements across three continents.
            </p>

            <HeroStats />
          </div>
        </section>

        {/* Block 6 — Services */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="max-w-3xl font-serif text-3xl font-normal text-ink sm:text-4xl md:text-[2.75rem]">
              Full-Spectrum Real Estate Services
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:gap-6">
              {SERVICES.map((card) => (
                <article
                  key={card.n}
                  className="border-t-2 border-brand bg-white pt-6 shadow-none transition-shadow"
                >
                  <p className="font-sans text-3xl text-brand ml-2">{card.n}</p>
                  <h3 className="mt-3 text-sm ml-2 font-bold uppercase tracking-wide text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm ml-2 leading-relaxed text-neutral-600">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Block 7 — Quote */}
        <section className="bg-[#1a1a1a] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <blockquote className="font-serif text-2xl font-normal leading-snug sm:text-3xl md:text-[2rem]">
              “We reduce development risk by building integrated solutions — from concept through to signed operator
              agreements.”
            </blockquote>
            <footer className="mt-8 text-xs font-medium uppercase tracking-[0.18em] text-white/80">
              Elena Ristavaara, MRICS · CCIM — Founder, Kensington Advisors
            </footer>
          </div>
        </section>

        {/* Block 8 — Geography */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
            <div className="flex flex-wrap gap-3">
              {GEO_TAGS.map((t) => (
                <span
                  key={t}
                  className="border border-brand px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Blocks 9–11 — Founder */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <Eyebrow>Founder &amp; Principal</Eyebrow>
            <h2 className="font-serif text-4xl font-normal text-ink sm:text-5xl md:text-6xl">
              Elena <span className="text-brand">Ristavaara</span>
            </h2>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              MRICS · CCIM · MBA · ESPA Board Member · CEM London
            </p>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
              <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                One of Europe’s most credentialed real estate advisors, with over 25 years spanning investment banking,
                fund management, hospitality development, and capital markets across Russia, CIS, Europe, and Southeast
                Asia.
              </p>
              <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                Board Member of ESPA (European Spas Association). Key speaker at MIPIM, IHIF, and major international
                real estate conferences. Published in the Financial Times, Moscow Times, Kommersant, and Vedomosti.
              </p>
            </div>

            <div className="mt-14 border-t border-neutral-200 pt-10">
              <div className="grid gap-0">
                {CAREER.map((row) => (
                  <div
                    key={row.company}
                    className="grid gap-2 border-b border-neutral-100 py-5 last:border-b-0 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-10"
                  >
                    <div className="text-sm font-bold text-ink">{row.company}</div>
                    <div className="text-sm leading-relaxed text-neutral-600">{row.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Block 12 — Track record */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="max-w-5xl font-serif text-3xl font-normal text-ink sm:text-4xl md:text-[2.75rem]">
              Track Record — Hospitality & Wellness
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {TRACK_RECORD.map((p) => (
                <article key={p.name} className="border-t-2 border-brand pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">{p.tag}</p>
                  <h3 className="mt-2 text-base font-bold text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Block 13 — Clients */}
        <section className="border-b border-neutral-200 bg-neutral-100">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <Eyebrow>Clients</Eyebrow>
            <h2 className="max-w-3xl font-serif text-3xl font-normal text-ink sm:text-4xl md:text-[2.75rem]">
              Trusted by Global Leaders
            </h2>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {CLIENTS.map((name) => (
                <div
                  key={name}
                  className="flex min-h-[4.5rem] items-center justify-center bg-white px-3 py-4 text-center text-xs font-medium text-ink shadow-sm sm:text-sm"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Block 14 — Philosophy */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 className="max-w-3xl font-serif text-3xl font-normal text-ink sm:text-4xl md:text-[2.75rem]">
              Senior Judgment at Every Stage
            </h2>
            <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
              <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                We embed senior leadership alongside your team from first principles through execution: market
                realism, operator economics, and capital discipline aligned in one workflow. That integration is how
                complex hospitality and wellness assets move from concept to signed agreements without losing
                strategic clarity.
              </p>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-10 xl:grid-cols-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Credentials</p>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                    <li>MRICS · CCIM advisory standards</li>
                    <li>Hospitality, wellness, and mixed-use focus</li>
                    <li>Cross-border capital and operator networks</li>
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Direct line</p>
                  <p className="mt-3 text-sm text-neutral-600">
                    <a className="font-medium text-ink hover:text-brand" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                    <br />
                    <a className="hover:text-brand" href={`tel:${CONTACT.phoneFi.replace(/\s/g, '')}`}>
                      {CONTACT.phoneFi}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 15 — CTA */}
        <section className="bg-brand py-16 text-center text-white sm:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-serif text-3xl font-normal sm:text-4xl md:text-[2.75rem]">Let’s Discuss Your Project</h2>
            <p className="mt-4 text-sm text-white/90 sm:text-base">
              Confidential conversations for owners, investors, and development teams — from operator strategy to
              capital structure.
            </p>
            <a
              className="mt-8 inline-flex border border-white/40 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-brand"
              href={`mailto:${CONTACT.email}?subject=Project%20discussion`}
            >
              Start a conversation
            </a>
          </div>
        </section>

        {/* Block 16 — Contact */}
        <section>
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Email</p>
                <a className="mt-2 block text-sm font-medium text-ink hover:text-brand" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Finland</p>
                <a className="mt-2 block text-sm font-medium text-ink hover:text-brand" href={`tel:${CONTACT.phoneFi.replace(/\s/g, '')}`}>
                  {CONTACT.phoneFi}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">International</p>
                <a className="mt-2 block text-sm font-medium text-ink hover:text-brand" href={`tel:${CONTACT.phoneIntl.replace(/\s/g, '')}`}>
                  {CONTACT.phoneIntl}
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Web</p>
                <a
                  className="mt-2 block text-sm font-medium text-ink hover:text-brand"
                  href={`https://${CONTACT.web}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {CONTACT.web}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Block 17 — Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-[11px] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>TMI Kensington Advisors · Reg. 2624553-2 · Mikkeli, Finland</p>
          <p>© 2025 Kensington Advisors</p>
        </div>
      </footer>
    </div>
  )
}
