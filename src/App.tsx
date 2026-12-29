import { MotionConfig, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import Icon from './components/Icon'
import ProjectArt from './components/ProjectArt'
import RevealText from './components/RevealText'
import { achievements, education, experience, github, intro, links, places, projects, skills } from './data/profile'

const sections = ['achievements', 'experience', 'projects', 'github', 'contact']
const navNames: Record<string, string> = { achievements: 'Awards', github: 'GitHub' }
const FEATURED = 5

const External = ({ href, className, label, children }: { href: string; className?: string; label?: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>{children}</a>
)

const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => <li key={t} className="rounded-md border border-line bg-ground/70 px-2.5 py-1 text-[13px] text-soft">{t}</li>)}
  </ul>
)

const Heading = ({ children }: { children: string }) => (
  <h2 className="mb-10 text-[clamp(2rem,4.4vw,3rem)] uppercase after:mt-5 after:block after:h-0.5 after:w-24 after:bg-white/40"><RevealText text={children} by="letter" /></h2>
)

const button = 'inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-medium transition-colors'

function Nav() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
      }),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const id of ['top', ...sections]) seen.observe(document.getElementById(id)!)
    return () => seen.disconnect()
  }, [])
  return (
    <header className="fixed inset-x-0 top-3 z-20 flex justify-center px-3">
      <nav aria-label="Main" className="flex max-w-full overflow-x-auto rounded-full border border-line bg-ground/90 px-1 [scrollbar-width:none] sm:px-4">
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'true' : undefined}
            className="flex min-h-11 items-center px-1.5 text-[13px] text-soft hover:text-white aria-[current]:text-glow sm:px-4 sm:text-[15px]"
          >
            {navNames[id] ?? id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  const socials = [
    ['github', 'GitHub', links.github],
    ['linkedin', 'LinkedIn', links.linkedin],
  ] as const
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-lines absolute inset-0" />
      <div className="wrap relative flex min-h-[min(100svh,860px)] flex-col pt-28 lg:pt-36">
        <div className="relative -mx-2 flex grow flex-col justify-between gap-14 rounded-t-[48px] border border-b-0 border-line bg-ground px-5 pt-14 pb-8 sm:mx-0 sm:px-12 lg:px-16 lg:pt-16">
          <motion.div initial={{ y: 28 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <p className="text-xl lg:text-2xl">Hello, I’m</p>
            <h1 className="mt-2 text-[clamp(2rem,10.2vw,7.6rem)] leading-[1.02] tracking-tight uppercase">
              <RevealText text="Sevinch Djabbarova" by="letter" delay={0.15} lines />
            </h1>
            <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="max-w-xl text-lg text-[#d4d4d9]"><RevealText text={intro} delay={0.7} /></p>
              <div className="flex flex-wrap items-center gap-3">
                <a href="#contact" className={`${button} bg-white text-ground hover:bg-glow`}>Get in touch</a>
                <a href={links.resume} download className={`${button} order-last border border-line bg-ground sm:order-none hover:border-white`}>
                  <Icon name="save" /> Download résumé
                </a>
                {socials.map(([icon, label, href]) => (
                  <External key={icon} href={href} label={label} className="grid size-12 place-items-center rounded-full bg-white text-ground transition-colors hover:bg-glow">
                    <Icon name={icon} />
                  </External>
                ))}
              </div>
            </div>
          </motion.div>
          <ul aria-label="Where I have studied and worked" className="flex flex-wrap gap-x-8 gap-y-2 font-display font-semibold text-[#85858d] lg:justify-between">
            {places.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section id="achievements" aria-label="Achievements" className="border-y border-line bg-panel">
      <ul className="wrap grid gap-x-8 gap-y-9 py-12 sm:grid-cols-2 lg:py-16">
        {achievements.map((a) => (
          <li key={a.title}>
            <Icon name="cup" className="-ml-1 size-9 text-glow" />
            <h3 className="mt-3 text-2xl">{a.title}</h3>
            <p className="mt-1.5 text-soft">{a.text}</p>
            <p className="mt-1.5 text-sm">{a.when}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="wrap py-20 lg:py-28">
      <Heading>Experience</Heading>
      <ol className="border-t border-line">
        {experience.map((job) => (
          <motion.li
            key={job.org}
            initial={{ y: 32 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="border-b border-line"
          >
            <details className="group">
              <summary className="grid cursor-pointer grid-cols-[3rem_1fr] gap-x-5 py-7 sm:grid-cols-[3.5rem_1fr_auto]">
                <span className="grid size-12 place-items-center rounded-full bg-white sm:size-14">
                  <img src={job.logo} alt="" className="size-7 object-contain sm:size-8" />
                </span>
                <span>
                  <span className="block font-display text-xl leading-snug font-bold group-hover:text-glow">{job.role}</span>
                  <span className="block text-soft">{job.org}</span>
                </span>
                <span className="col-start-2 mt-1 flex items-center gap-2 self-start text-[15px] text-glow sm:col-start-3 sm:mt-0.5">
                  {job.period}
                  <Icon name="down" className="size-5 transition-transform group-open:rotate-180" />
                </span>
                <span className="col-start-2 mt-3 block font-medium sm:col-end-4">{job.summary}</span>
                <span className="col-start-2 mt-3 block sm:col-end-4"><Tags items={job.tags} /></span>
              </summary>
              <ul className="ml-[4.25rem] grid max-w-3xl list-disc gap-2 pb-8 pl-4 text-[#d4d4d9] marker:text-glow sm:ml-[4.75rem]">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </details>
          </motion.li>
        ))}
      </ol>
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl uppercase">Education</h3>
          <ul className="mt-6 grid gap-4">
            {education.map((e) => (
              <li key={e.title} className="rounded-2xl bg-panel p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-display text-lg font-bold">{e.title}</h4>
                  {e.gpa && <p className="shrink-0 text-soft">GPA {e.gpa}</p>}
                </div>
                <p className="text-soft">{e.text}</p>
                <p className="mt-1 text-[15px] text-glow">{e.when}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl uppercase">Skills</h3>
          <dl className="mt-3">
            {skills.map(([group, items]) => (
              <div key={group} className="border-b border-line py-3.5 sm:grid sm:grid-cols-[8.5rem_1fr]">
                <dt className="font-medium">{group}</dt>
                <dd className="text-soft">{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [all, setAll] = useState(false)
  return (
    <section id="projects" className="border-t border-line">
      <div className="wrap py-20 lg:py-28">
        <Heading>Projects</Heading>
        <ul className="grid gap-4 lg:grid-cols-2">
          {projects.slice(0, all ? undefined : FEATURED).map((p) => (
            <li key={p.name} className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-white/50 ${p.image ? 'lg:col-span-2 lg:flex-row' : ''}`}>
              {p.image && <img src={p.image} alt={p.imageAlt} width={1400} height={788} className="w-full self-center lg:w-[58%]" />}
              {p.art && (
                <div className="relative h-44 lg:h-52">
                  <ProjectArt name={p.art} />
                  <div className="absolute inset-0 bg-linear-to-t from-panel to-transparent to-60%" />
                </div>
              )}
              <div className={`flex grow flex-col p-6 ${p.image ? 'lg:p-9' : ''}`}>
                <h3 className={p.image ? 'text-3xl' : 'text-xl'}>
                  {p.url ? <External href={p.url} className="after:absolute after:inset-0 group-hover:text-glow">{p.name}</External> : p.name}
                </h3>
                <p className="mt-2 mb-5 max-w-3xl text-soft">{p.text}</p>
                <div className="mt-auto flex items-end justify-between gap-4">
                  <Tags items={p.tags} />
                  {p.url && <Icon name="out" className="size-6 group-hover:text-glow" />}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className={`${button} cursor-pointer border border-line hover:border-white`}>
            {all ? 'Show fewer' : `Show ${projects.length - FEATURED} more`}
            <Icon name="down" className={`size-5 ${all ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </section>
  )
}

function GitHub() {
  const max = Math.max(...github.languages.map(([, n]) => n))
  return (
    <section id="github" className="border-t border-line">
      <div className="wrap py-20 lg:py-28">
        <Heading>GitHub</Heading>
        <div className="grid gap-10 rounded-2xl bg-panel p-6 lg:grid-cols-2 lg:gap-16 lg:p-10">
          <div>
            <p className="flex items-center gap-4"><span className="font-display text-7xl leading-none font-bold">{github.total}</span> public repositories,<br />by main language</p>
            <dl className="mt-8 grid gap-3">
              {github.languages.map(([name, n]) => (
                <div key={name} className="grid grid-cols-[9.5rem_1fr_1.25rem] items-center gap-3 text-[15px]">
                  <dt>{name}</dt>
                  <dd aria-hidden="true" className="h-3 rounded-r-full bg-glow" style={{ width: `${(n / max) * 100}%` }} />
                  <dd className="text-right">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="grid content-start">
            {github.more.map((r) => (
              <li key={r.name} className="border-b border-line">
                <External href={r.url} className="group flex items-center justify-between gap-4 py-3.5">
                  <span>
                    <span className="block font-medium break-words group-hover:text-glow">{r.name.replaceAll('-', ' ')}</span>
                    <span className="block text-[15px] text-soft">{r.text}</span>
                  </span>
                  <Icon name="out" />
                </External>
              </li>
            ))}
            <li className="pt-5"><External href={links.github} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-glow">github.com/dxseva</External></li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="wrap py-24 text-center lg:py-32">
        <h2 className="text-[clamp(2.4rem,6vw,4.5rem)] uppercase"><RevealText text="Let’s talk" by="letter" /></h2>
        <p className="mt-4 text-lg text-soft">Have a data or conversational AI project in mind? Write to me.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${links.email}`} className={`${button} bg-white text-ground hover:bg-glow`}><Icon name="mail" /> {links.email}</a>
          <External href={links.linkedin} className={`${button} border border-line hover:border-white`}><Icon name="linkedin" /> LinkedIn</External>
          <External href={links.github} className={`${button} border border-line hover:border-white`}><Icon name="github" /> GitHub</External>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Achievements />
        <Experience />
        <Projects />
        <GitHub />
        <Contact />
      </main>
      <footer className="border-t border-line py-7 text-center text-[15px] text-soft">© 2026 Sevinch Djabbarova, Tashkent</footer>
    </MotionConfig>
  )
}
