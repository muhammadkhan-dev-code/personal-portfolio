import { useEffect, useState } from 'react'
import {
  Activity,
  ArrowUp,
  Award,
  Bot,
  Brain,
  Briefcase,
  Calendar,
  Check,
  Cloud,
  Copy,
  Database,
  GraduationCap,
  Languages,
  Layers,
  Mail,
  MapPin,
  Moon,
  Network,
  Phone,
  Scan,
  Sun,
  TrendingUp,
  Youtube,
} from 'lucide-react'
import mLogo from './assets/m-logo.png'
import {
  about,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  techIcons,
} from './data/portfolio.js'

/* Colour combination: deep navy ink (#0C1B2E) + royal blue accent
   (#1D4ED8 light / #93C5FD dark). Everything else is black, white,
   and grey. Navy is used for main buttons and headings; blue for
   links, the role line, and focus rings. */

// Live clock in Muhammad's timezone (Asia/Karachi, PKT)
function useLocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: profile.timezone,
  }).format(now)
}

/* ── Small pieces ──────────────────────────────────────── */

function Pill({ children }) {
  return (
    <span className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
      {children}
    </span>
  )
}

// Skills with their real brand icon. Brand icons come from Devicons
// (full-colour SVGs); skills with no brand logo use a Lucide icon.
const CONCEPT_ICONS = {
  brain: Brain,
  network: Network,
  layers: Layers,
  languages: Languages,
  bot: Bot,
  database: Database,
  cloud: Cloud,
  scan: Scan,
  youtube: Youtube,
}

function SkillIcon({ icon }) {
  if (typeof icon === 'string' && icon.startsWith('http')) {
    return (
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white p-0.5">
        <img src={icon} alt="" className="h-4 w-4" loading="lazy" />
      </span>
    )
  }
  const Icon = CONCEPT_ICONS[icon] || Brain
  return <Icon className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-300" />
}

function SkillPill({ skill }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
      <SkillIcon icon={skill.icon} />
      {skill.name}
    </span>
  )
}

// Tech on a project card, with the same real brand icon as in Skills.
function TechPill({ tech }) {
  const icon = techIcons[tech]
  if (!icon) return <Pill>{tech}</Pill>
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
      <SkillIcon icon={icon} />
      {tech}
    </span>
  )
}

// One clear icon per project, shown in the card header.
const PROJECT_ICONS = {
  activity: Activity,
  'trending-up': TrendingUp,
  youtube: Youtube,
}

function Section({ id, title, icon, children }) {
  return (
    <section id={id} className="scroll-mt-24 pt-10 sm:pt-14">
      <h2 className="flex items-center gap-2 text-lg font-bold sm:text-xl">
        {icon}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function GithubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12v3.15c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  )
}

/* ── App ───────────────────────────────────────────────── */

const NAV = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['GitHub', '#github'],
  ['Connect', '#connect'],
]

export default function App() {
  const [dark, setDark] = useState(false)
  const [active, setActive] = useState('#home')
  const [showTop, setShowTop] = useState(false)
  const [copied, setCopied] = useState(false)
  const [chartOk, setChartOk] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('')
  const [sending, setSending] = useState(false)

  const time = useLocalTime()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Active section in the bottom nav + back-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    NAV.forEach(([, href]) => {
      const el = document.querySelector(href)
      if (el) obs.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      obs.disconnect()
    }
  }, [])

  // No GitHub API calls: the stats boxes and repo list were removed,
  // so the page never waits on GitHub or hits its rate limit.
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  // Frontend-only for now: the form sends by email. When a backend
  // URL is set in portfolio.js (profile.backendUrl), the message is
  // saved there instead — no other code needs to change.
  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setFormStatus('')
    if (profile.backendUrl) {
      try {
        const res = await fetch(`${profile.backendUrl}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to send')
        setFormStatus('Thanks — your message was sent. I will get back to you soon.')
        setForm({ name: '', email: '', message: '' })
        return
      } catch {
        // Backend unreachable — fall through to email below.
      } finally {
        setSending(false)
      }
    }
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio message from ${form.name}`,
    )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`
    setFormStatus('Your mail app opened with the message pre-filled — just press send there.')
    setSending(false)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main>
        <div className="mx-auto w-full max-w-[700px] px-4 pt-8 sm:px-5 sm:pt-10">
        {/* ── Hero ─────────────────────────────────────────── */}
        <header id="home" className="fade-in scroll-mt-24">
          <div className="flex items-start justify-between gap-4 sm:gap-6">
            <div>
              <h1 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">Hi, I&apos;m {profile.name} 👋</h1>
              <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                <span className="h-2 w-2 rounded-full bg-blue-700 dark:bg-blue-300" aria-hidden="true" />
                {profile.location} · {time} · Open to opportunities
              </p>
              <p className="mt-3 text-base font-semibold text-blue-700 sm:text-lg dark:text-blue-300">
                {profile.role} · AI Engineer
              </p>
              <p className="mt-1 text-neutral-600 dark:text-neutral-400">{profile.tagline}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#connect"
                  className="rounded-full bg-[#0c1b2e] px-5 py-2 text-sm font-medium text-white transition hover:opacity-85 dark:bg-white dark:text-[#0c1b2e]"
                >
                  Get in Touch
                </a>
                <a
                  href={profile.resume}
                  download="MUHAMMAD_KHAN_RESUME.pdf"
                  className="rounded-full border border-neutral-300 px-5 py-2 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
                >
                  Download Resume
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">
                  <GithubIcon />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">
                  <LinkedinIcon />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
            <img
              src={profile.photo}
              alt="Muhammad Khan"
              className="h-20 w-20 shrink-0 rounded-full border border-neutral-200 object-cover sm:h-28 sm:w-28 lg:h-36 lg:w-36 dark:border-neutral-800"
            />
          </div>
        </header>

        {/* ── About ────────────────────────────────────────── */}
        <Section id="about" title="About">
          {about.map((p) => (
            <p key={p.slice(0, 24)} className="mb-3 leading-relaxed text-neutral-700 dark:text-neutral-300">
              {p}
            </p>
          ))}
        </Section>

        {/* ── Experience ───────────────────────────────────── */}
        <Section id="experience" title="Work Experience" icon={<Briefcase className="h-5 w-5" />}>
          <div className="space-y-4">
            {experience.map((job) => (
              <article key={job.role} className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
                <p className="font-semibold">{job.role}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {job.company} · {job.period} · {job.location}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{job.summary}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* ── Education ────────────────────────────────────── */}
        <Section id="education" title="Education" icon={<GraduationCap className="h-5 w-5" />}>
          <div className="space-y-5">
            {education.map((ed) => (
              <div key={ed.degree} className="flex items-start gap-4">
                {ed.logo && (
                  <img
                    src={ed.logo}
                    alt={ed.logoAlt || ed.school}
                    className="h-12 w-12 shrink-0 rounded-xl border border-neutral-200 bg-white object-contain p-1 sm:h-14 sm:w-14 dark:border-neutral-800"
                  />
                )}
                <div>
                  <p className="font-semibold">{ed.degree}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {ed.schoolUrl ? (
                      <a href={ed.schoolUrl} target="_blank" rel="noreferrer" className="text-blue-700 underline dark:text-blue-300">
                        {ed.school}
                      </a>
                    ) : (
                      ed.school
                    )}{' '}
                    · {ed.period}
                  </p>
                  {ed.detail && <p className="text-sm text-neutral-600 dark:text-neutral-400">{ed.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Skills ───────────────────────────────────────── */}
        <Section id="skills" title="Skills">
          <div className="space-y-5">
            {skillGroups.map((g) => (
              <div key={g.group}>
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-500">{g.group}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <SkillPill key={s.name} skill={s} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Certifications ───────────────────────────────── */}
        <Section id="certifications" title="Certifications" icon={<Award className="h-5 w-5" />}>
          <div className="grid gap-2 sm:grid-cols-2">
            {certifications.map((c) => (
              <div key={c.name} className="flex h-full items-start gap-2 rounded-xl border border-neutral-200 p-3 text-sm dark:border-neutral-800">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-300" />
                <span>
                  <span className="block font-medium leading-snug">{c.name}</span>
                  <span className="text-neutral-500">{c.issuer}</span>
                </span>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* ── Projects (wide: three columns in one row) ─────── */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        <Section id="projects" title="Latest Work">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-neutral-500">{projects.length} featured projects</p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0c1b2e] px-4 py-1.5 text-sm font-medium text-white transition hover:opacity-85 dark:bg-white dark:text-[#0c1b2e]"
            >
              <GithubIcon className="h-4 w-4" /> View all on GitHub
            </a>
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => {
              const ProjectIcon = PROJECT_ICONS[p.icon] || Activity
              return (
                <article key={p.name} className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800">
                  <div className="flex items-center gap-3 bg-blue-50/60 px-4 py-4 sm:gap-4 sm:px-5 sm:py-5 dark:bg-neutral-900/60">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0c1b2e] text-white sm:h-12 sm:w-12 dark:bg-white dark:text-[#0c1b2e]">
                      <ProjectIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                        {p.tag} · {p.period}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold leading-snug sm:text-lg">{p.short}</h3>
                    </div>
                    <span className="ml-auto shrink-0 text-xl font-bold text-blue-700/20 sm:text-2xl dark:text-blue-300/20">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="text-sm font-medium text-neutral-500">{p.name}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <TechPill key={t} tech={t} />
                      ))}
                    </div>
                    <a href={p.source} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-blue-700 underline dark:text-blue-300">
                      <GithubIcon className="h-4 w-4" /> View Source on GitHub
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </Section>
      </div>

      <div className="mx-auto w-full max-w-[700px] px-4 pb-32 sm:px-5">
        {/* ── GitHub Activity ──────────────────────────────── */}
        <Section id="github" title="GitHub Activity">
          {chartOk ? (
            <a href={profile.github} target="_blank" rel="noreferrer">
              <img
                src={`https://ghchart.rshah.org/1d4ed8/${profile.githubUsername}`}
                alt="Muhammad Khan's GitHub contribution graph"
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800"
                loading="lazy"
                onError={() => setChartOk(false)}
              />
            </a>
          ) : (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-sm transition hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
            >
              <GithubIcon className="h-6 w-6 shrink-0" />
              <span>
                <span className="block font-medium">@{profile.githubUsername} on GitHub</span>
                <span className="text-neutral-500">View my recent work and repositories</span>
              </span>
            </a>
          )}
          <p className="mt-2 text-sm text-neutral-500">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-blue-700 underline dark:text-blue-300">
              @{profile.githubUsername} on GitHub
            </a>
            {' · '}View my recent work
          </p>
        </Section>

        {/* ── Connect ──────────────────────────────────────── */}
        <Section id="connect" title="Connect with me">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={
                profile.scheduling ||
                `mailto:${profile.email}?subject=${encodeURIComponent('Meeting request')}&body=${encodeURIComponent('Hi Muhammad,\n\nI would like to schedule a meeting with you.\n\nThanks!')}`
              }
              {...(profile.scheduling ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              <Calendar className="h-4 w-4" /> Schedule a Meeting
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0a66c2] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004182]"
            >
              <LinkedinIcon className="h-4 w-4" /> Chat on LinkedIn
            </a>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-neutral-400">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-300">
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-300">
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {profile.location} · {time}
            </span>
            <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-300">
              {copied ? <Check className="h-4 w-4 text-blue-700 dark:text-blue-300" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Email copied!' : 'Copy email'}
            </button>
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-blue-700 dark:border-neutral-700 dark:focus:border-blue-300"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder={profile.email}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-blue-700 dark:border-neutral-700 dark:focus:border-blue-300"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">Message</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder="Please describe your project or enquiry."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-blue-700 dark:border-neutral-700 dark:focus:border-blue-300"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-lg bg-[#0c1b2e] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50 dark:bg-white dark:text-[#0c1b2e]"
            >
              {sending ? 'Sending…' : 'Send Message'}
            </button>
            {formStatus && <p className="text-sm text-blue-700 dark:text-blue-300">{formStatus}</p>}
          </form>
        </Section>

        <footer className="flex flex-wrap items-center justify-center gap-2 pt-12 text-center text-sm text-neutral-500">
          Designed and Developed by
          <img src={mLogo} alt="Muhammad Khan logo" className="h-6 w-auto rounded" />
          <span className="rounded bg-neutral-100 px-2 py-0.5 font-medium text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
            {profile.name}
          </span>
        </footer>
      </div>
      </main>

      {/* ── Back to top ───────────────────────────────────── */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-20 right-4 z-50 rounded-full border border-neutral-200 bg-white p-2.5 shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* ── Floating bottom nav (like the sample) ─────────── */}
      <nav className="no-scrollbar fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-0.5 overflow-x-auto rounded-full border border-neutral-200 bg-white/90 px-1.5 py-1.5 shadow-lg backdrop-blur sm:gap-1 sm:px-2 dark:border-neutral-800 dark:bg-neutral-900/90">
        {NAV.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
              active === href
                ? 'bg-[#0c1b2e] text-white dark:bg-white dark:text-[#0c1b2e]'
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white'
            }`}
          >
            {label}
          </a>
        ))}
        <button
          type="button"
          onClick={() => setDark(!dark)}
          aria-label="Toggle dark mode"
          className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#0c1b2e] px-3 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-[#0c1b2e]"
        >
          {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          {dark ? 'Light' : 'Dark'}
        </button>
      </nav>
    </div>
  )
}
