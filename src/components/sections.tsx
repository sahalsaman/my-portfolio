import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { experience, marquee, profile, projects, skills } from '../data'
import {
  Counter,
  Magnetic,
  Reveal,
  Roll,
  ScrollText,
  SplitHeading,
  Star,
  VelocityMarquee,
  ease,
} from './fx'

/* ---------------- Loader ---------------- */
export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const img = new Image()
    img.src = '/sahal.jpg'
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1900)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])
  return (
    <motion.div
      className="loader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className="mono">Sahal Saman — Portfolio</span>
        <span className="mono">Calicut, IN</span>
      </div>
      <div>
        <div className="loader-count">{count}</div>
        <div className="loader-bar">
          <motion.span style={{ scaleX: count / 100 }} />
        </div>
      </div>
    </motion.div>
  )
}

/* ---------------- Nav ---------------- */
export function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <motion.nav
        className="nav"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease, delay: 0.9 }}
      >
        <a href="#top" className="nav-logo" aria-label="Back to top">
          sahal.
        </a>
        <div className="nav-links">
          <a href="#about"><Roll>About</Roll></a>
          <a href="#work"><Roll>Experience</Roll></a>
          <a href="#projects"><Roll>Projects</Roll></a>
          <a href="#contact" className="keep"><Roll>Contact</Roll></a>
        </div>
      </motion.nav>
    </>
  )
}

/* ---------------- Hero ---------------- */
function Chars({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split('').map((c, i) => (
        <motion.span
          key={i}
          className="char"
          initial={{ y: '115%', rotate: 8 }}
          animate={{ y: '0%', rotate: 0 }}
          transition={{ duration: 1.2, ease, delay: delay + i * 0.045 }}
        >
          {c}
        </motion.span>
      ))}
    </>
  )
}

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="hero-role" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // pointer tilt for portrait
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 })
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 })

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div style={{ y: titleY, opacity: fade, gridColumn: 1, alignSelf: 'end' }}>
        <motion.p
          className="mono"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          style={{ marginBottom: '1.5rem' }}
        >
          ( Portfolio · 2026 ) — Hello, I'm
        </motion.p>
        <h1 className="hero-title" aria-label={profile.name}>
          <span className="line" aria-hidden>
            <Chars text={profile.first} delay={0.1} />
          </span>
          <span className="line serif" aria-hidden>
            <Chars text={profile.last} delay={0.35} />
          </span>
        </h1>
      </motion.div>

      <motion.div
        className="hero-portrait"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onPointerLeave={() => {
          mx.set(0)
          my.set(0)
        }}
        style={{ rotateX: rotX, rotateY: rotY }}
        initial={{ clipPath: 'inset(100% 0% 0% 0% round 1.4rem)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 1.4rem)' }}
        transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        data-cursor="hi!"
      >
        <div className="frame">
          <motion.img
            src="/sahal.jpg"
            alt="Portrait of Sahal Saman at a café"
            style={{ y: imgY }}
            initial={{ scale: 1.35 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease, delay: 0.2 }}
          />
        </div>
        <div className="spin-badge" aria-hidden>
          <svg viewBox="0 0 110 110">
            <defs>
              <path id="circ" d="M55,55 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
            </defs>
            <text>
              <textPath href="#circ">Full stack · Frontend · Vibe coder · </textPath>
            </text>
          </svg>
          <div className="core">✦</div>
        </div>
        <motion.div
          className="badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.4 }}
        >
          <span className="pulse" /> Open to new opportunities
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-meta"
        style={{ opacity: fade }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.9 }}
      >
        <RotatingRole />
        <p style={{ color: 'var(--ink-dim)', lineHeight: 1.6, margin: 0, fontSize: '1.05rem' }}>
          Four years crafting web apps for global brands like Dell, Acer and Britannia, plus travel booking engines and SaaS for freelance clients. Based in{' '}
          {profile.location}.
        </p>
        <div className="hero-bottom">
          <Magnetic>
            <a href="#projects" className="btn solid">
              <Roll>See my work</Roll> <span aria-hidden>↘</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a href={`mailto:${profile.email}`} className="btn">
              <Roll>Get in touch</Roll>
            </a>
          </Magnetic>
          <div className="scroll-cue mono">
            <i /> Scroll
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* ---------------- Marquee ---------------- */
export function TechMarquee() {
  return (
    <VelocityMarquee>
      {marquee.map((m) => (
        <span className="marquee-item" key={m}>
          {m} <Star />
        </span>
      ))}
    </VelocityMarquee>
  )
}

/* ---------------- About ---------------- */
export function About() {
  return (
    <section className="section" id="about">
      <div className="section-head">
        <SplitHeading className="section-title" text="About me" />
        <span className="mono">( 01 )</span>
      </div>
      <div className="about-grid">
        <Reveal>
          <p className="mono">Who I am</p>
        </Reveal>
        <div>
          <ScrollText className="about-text" text={profile.summary} />
          <div className="stats">
            <div className="stat">
              <Counter to={4} suffix="+" />
              <span className="mono">Years building</span>
            </div>
            <div className="stat">
              <Counter to={24} suffix="+" />
              <span className="mono">Products shipped</span>
            </div>
            <div className="stat">
              <Counter to={3} />
              <span className="mono">Languages spoken</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Experience ---------------- */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <section className="section" id="work" style={{ background: 'var(--bg-2)' }}>
      <div className="section-head">
        <SplitHeading className="section-title" text="Experience" />
        <span className="mono">( 02 )</span>
      </div>
      <div className="timeline" ref={ref}>
        <div className="timeline-line">
          <motion.span style={{ scaleY }} />
        </div>
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <div className="job">
              <div>
                <p className="mono" style={{ margin: '0.6rem 0 0' }}>
                  {job.period}
                </p>
              </div>
              <div>
                <h3>{job.company}</h3>
                <span className="serif accent" style={{ fontSize: '1.5rem' }}>
                  {job.role}
                </span>
                <p>{job.blurb}</p>
                <div className="tags">
                  {job.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal>
          <div className="job">
            <div>
              <p className="mono" style={{ margin: '0.6rem 0 0' }}>
                Graduated Apr 2021
              </p>
            </div>
            <div>
              <h3>Calicut University</h3>
              <span className="serif accent" style={{ fontSize: '1.5rem' }}>
                BSc Computer Science
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Projects ---------------- */
const palettes = [
  'linear-gradient(135deg,#e8a25c,#c8643b)',
  'linear-gradient(135deg,#f1e9dd,#e8a25c)',
  'linear-gradient(135deg,#c8643b,#7a2f1d)',
  'linear-gradient(135deg,#d8c3a5,#8a6f4e)',
]

export function Projects() {
  const orgs = ['All', 'Freelance', 'Hash Connect', 'Stunntech', 'Academic']
  const [filter, setFilter] = useState('All')
  const [hovered, setHovered] = useState<number | null>(null)
  const list = useMemo(
    () => projects.filter((p) => filter === 'All' || p.org === filter),
    [filter],
  )

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 18 })
  const sy = useSpring(y, { stiffness: 150, damping: 18 })
  const vx = useSpring(0, { stiffness: 120, damping: 20 })
  const rotate = useTransform(vx, [-40, 40], [-12, 12])

  return (
    <section
      className="section projects"
      id="projects"
      onPointerMove={(e) => {
        vx.set(Math.max(-40, Math.min(40, e.clientX - x.get())))
        x.set(e.clientX)
        y.set(e.clientY)
      }}
    >
      <div className="section-head" style={{ flexWrap: 'wrap' }}>
        <SplitHeading className="section-title" text="Selected work" />
        <span className="mono">( 03 )</span>
      </div>

      <LayoutGroup>
        <div className="filters" style={{ marginBottom: '2rem', isolation: 'isolate' }}>
          {orgs.map((o) => (
            <button
              key={o}
              className={`filter${filter === o ? ' active' : ''}`}
              onClick={() => setFilter(o)}
            >
              {filter === o && (
                <motion.i layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span>{o}</span>
            </button>
          ))}
        </div>

        <motion.div layout onPointerLeave={() => setHovered(null)}>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              const Row = p.link ? motion.a : motion.div
              return (
                <Row
                  layout
                  key={p.name}
                  className="proj-row"
                  {...(p.link ? { href: p.link, target: '_blank', rel: 'noreferrer' } : {})}
                  data-cursor={p.link ? 'open' : 'view'}
                  onPointerEnter={() => setHovered(projects.indexOf(p))}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  viewport={{ once: true, margin: '-5% 0px' }}
                  transition={{ duration: 0.7, ease, delay: Math.min(i, 6) * 0.04 }}
                >
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="proj-name">
                    {p.name}
                    <small>{p.desc}</small>
                  </span>
                  <span className="mono">{p.link ? 'GitHub ↗' : p.org}</span>
                </Row>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      <motion.div
        className="preview"
        style={{ x: sx, y: sy, rotate, background: palettes[(hovered ?? 0) % palettes.length] }}
        animate={{ scale: hovered !== null ? 1 : 0, opacity: hovered !== null ? 1 : 0 }}
        transition={{ duration: 0.4, ease }}
        aria-hidden
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={hovered ?? -1}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
          >
            {hovered !== null ? projects[hovered].name : ''}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

/* ---------------- Skills ---------------- */
function TiltCard({ children, i }: { children: React.ReactNode; i: number }) {
  const rx = useSpring(0, { stiffness: 150, damping: 15 })
  const ry = useSpring(0, { stiffness: 150, damping: 15 })
  return (
    <motion.div
      className="card"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay: i * 0.08 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        e.currentTarget.style.setProperty('--mx', `${px * 100}%`)
        e.currentTarget.style.setProperty('--my', `${py * 100}%`)
        ry.set((px - 0.5) * 10)
        rx.set((0.5 - py) * 10)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-head">
        <SplitHeading className="section-title" text="Toolkit" />
        <span className="mono">( 04 )</span>
      </div>
      <div className="bento">
        {skills.map((s, i) => (
          <TiltCard key={s.title} i={i}>
            <div>
              <span className="mono">0{i + 1}</span>
              <h4 style={{ marginTop: '0.6rem' }}>{s.title}</h4>
            </div>
            <div className="chips">
              {s.items.map((it, j) => (
                <motion.span
                  key={it}
                  className="chip"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease, delay: 0.3 + j * 0.05 }}
                >
                  {it}
                </motion.span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="mono">Local time · {t} IST</span>
}

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [-90, 0])
  return (
    <section className="contact" id="contact" ref={ref}>
      <p className="mono">( 05 ) — Have a project in mind?</p>
      <motion.h2 className="contact-big" style={{ x }}>
        Let's build <br />
        something <span className="serif">great</span>{' '}
        <motion.span style={{ display: 'inline-block', rotate, color: 'var(--accent)' }}>
          <Star size={80} />
        </motion.span>
      </motion.h2>
      <div className="contact-row">
        <a href={`mailto:${profile.email}`} className="email-link" data-cursor="mail">
          {profile.email}
        </a>
      </div>
      <div className="contact-row" style={{ marginTop: '2rem' }}>
        <Magnetic>
          <a className="btn solid" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Roll>LinkedIn</Roll> ↗
          </a>
        </Magnetic>
        <Magnetic>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            <Roll>GitHub</Roll> ↗
          </a>
        </Magnetic>
      </div>
      <footer className="footer">
        <span className="mono">© {new Date().getFullYear()} Sahal Saman</span>
        <LocalTime />
        <div className="footer-links">
          <a href="#top" className="mono">
            <Roll>Back to top ↑</Roll>
          </a>
        </div>
      </footer>
    </section>
  )
}
