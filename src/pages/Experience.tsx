import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Award, MapPin, Calendar, ArrowUpRight, Star } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import PaperCard from '../components/ui/GlassCard'
import { education, workExperience, relevantExperience, certifications } from '../data/experience'

const toSrc = (path: string) =>
  path.startsWith('http') ? path
    : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

function Logo({ src, name }: { src?: string; name: string }) {
  if (src) {
    return (
      <div
        className="h-19 shrink-0 flex items-center justify-center rounded-sm"
        style={{ minWidth: '3.5rem', maxWidth: '7rem', background: 'rgba(37,43,42,0.04)', border: '1px solid rgba(46,97,90,0.15)', padding: '6px' }}
      >
        <img
          src={toSrc(src)}
          alt={name}
          className="h-full w-auto max-w-full object-contain"
          onError={e => {
            /* Missing logo file: fall back to the organisation's initial. */
            const box = e.currentTarget.parentElement!
            box.innerHTML = ''
            box.style.background = 'rgba(46,97,90,0.08)'
            box.style.color = '#2e615a'
            box.style.minWidth = '3.5rem'
            box.className = box.className + ' font-display font-bold text-xl'
            box.textContent = name.charAt(0)
          }}
        />
      </div>
    )
  }
  return (
    <div
      className="w-14 h-14 rounded-sm flex items-center justify-center shrink-0 font-display font-bold text-xl"
      style={{ background: 'rgba(46,97,90,0.08)', border: '1px solid rgba(46,97,90,0.18)', color: '#2e615a' }}
    >
      {name.charAt(0)}
    </div>
  )
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.3 } },
}

export default function Experience() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">

      {/* Page header */}
      <ScrollReveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-gold pt-20 mb-6">Curriculum vitae</p>
        <h1 className="text-[clamp(30px,4vw,44px)] leading-[1.2] tracking-[-0.05em] mb-4">Experience</h1>
        <p className="text-ink-muted leading-relaxed mb-10">
          Academic background, research experience and professional certifications.
        </p>
      </ScrollReveal>

      {/* ── Education ─────────────────────────────── */}
      <ScrollReveal delay={0.05}>
        <div className="section-rule mb-6">
          <div className="flex items-center gap-2 shrink-0">
            <GraduationCap size={15} className="text-gold" />
            <span className="section-heading">Education</span>
          </div>
        </div>
      </ScrollReveal>

      <div className="space-y-4 mb-12">
        {education.map((edu, i) => (
          <ScrollReveal key={edu.institution} delay={i * 0.06}>
            <PaperCard className="p-6" accent="#2e615a">
              <div className="flex items-start gap-4">
                <Logo src={edu.logo} name={edu.institution} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                    <div>
                      <h2 className="font-display font-bold text-xl text-ink leading-snug">
                        {edu.institution}
                      </h2>
                      <p className="font-mono text-sm text-gold-dark mt-0.5">{edu.degree}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-1 mb-3 flex-wrap">
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
                      <Calendar size={11} /> {edu.period}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
                      <MapPin size={11} /> {edu.location}
                    </span>
                  </div>
                  <div className="h-px bg-rule mb-3" />
                  <ul className="space-y-1.5">
                    {edu.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-ink-muted">
                        <span className="text-gold mt-1 shrink-0">◆</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </PaperCard>
          </ScrollReveal>
        ))}
      </div>

      {/* ── Work Experience ───────────────────────── */}
      <ScrollReveal delay={0.05}>
        <div className="section-rule mb-6">
          <div className="flex items-center gap-2 shrink-0">
            <Briefcase size={15} className="text-gold" />
            <span className="section-heading">Work Experience</span>
          </div>
        </div>
      </ScrollReveal>

      <div className="space-y-4 mb-12">
        {workExperience.map((job, i) => (
          <ScrollReveal key={job.role + job.org} delay={i * 0.06}>
            <PaperCard className="p-6" accent="#2e615a">
              <div className="flex items-start gap-4">
                <Logo src={job.logo} name={job.org} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                    <div>
                      <h2 className="font-display font-bold text-xl text-ink leading-snug">
                        {job.role}
                      </h2>
                      <p className="font-mono text-sm text-gold-dark mt-0.5">{job.org}</p>
                    </div>
                    {job.badge && <span className="tag-navy whitespace-nowrap">{job.badge}</span>}
                  </div>
                  <div className="flex items-center gap-4 mt-1 mb-3 flex-wrap">
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
                      <Calendar size={11} /> {job.period}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
                      <MapPin size={11} /> {job.location}
                    </span>
                  </div>
                  <div className="h-px bg-rule mb-3" />
                  <ul className="space-y-1.5">
                    {job.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-ink-muted">
                        <span className="text-gold mt-1 shrink-0">◆</span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  {/* Promotion trail: the earlier role at the same org */}
                  {job.priorRole && (
                    <div className="relative mt-4 pl-4 border-l border-rule">
                      <span
                        className="absolute -left-[3.5px] top-[7px] w-[5px] h-[5px] rounded-full"
                        style={{ background: '#c3c8c2' }}
                      />
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-ink-faint">
                          Previously
                        </span>
                        <span className="font-display text-sm text-ink-muted">
                          {job.priorRole.role}
                        </span>
                        <span className="font-mono text-xs text-ink-faint">
                          · {job.priorRole.period}
                        </span>
                      </div>
                      {job.priorRole.details && (
                        <ul className="mt-1.5 space-y-1">
                          {job.priorRole.details.map((d, j) => (
                            <li key={j} className="text-sm text-ink-faint leading-relaxed">
                              {d}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </PaperCard>
          </ScrollReveal>
        ))}
      </div>

      {/* ── Relevant Experience ──────────────────── */}
      <ScrollReveal delay={0.05}>
        <div className="section-rule mb-6">
          <div className="flex items-center gap-2 shrink-0">
            <Star size={15} className="text-gold" />
            <span className="section-heading">Relevant Experience</span>
          </div>
        </div>
      </ScrollReveal>

      <div className="space-y-4 mb-12">
        {relevantExperience.map((job, i) => (
          <ScrollReveal key={job.role + job.org} delay={i * 0.06}>
            <PaperCard className="p-6" accent="#2e615a">
              <div className="flex items-start gap-4">
                <Logo src={job.logo} name={job.org} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                    <div>
                      <h2 className="font-display font-bold text-xl text-ink leading-snug">{job.role}</h2>
                      <p className="font-mono text-sm text-gold-dark mt-0.5">{job.org}</p>
                    </div>
                    {job.badge && <span className="tag-navy whitespace-nowrap">{job.badge}</span>}
                  </div>
                  <div className="flex items-center gap-4 mt-1 mb-3 flex-wrap">
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
                      <Calendar size={11} /> {job.period}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-faint">
                      <MapPin size={11} /> {job.location}
                    </span>
                  </div>
                  <div className="h-px bg-rule mb-3" />
                  <ul className="space-y-1.5">
                    {job.details.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-ink-muted">
                        <span className="text-gold mt-1 shrink-0">◆</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </PaperCard>
          </ScrollReveal>
        ))}
      </div>

      {/* ── Certifications ────────────────────────── */}
      <ScrollReveal delay={0.05}>
        <div className="section-rule mb-6">
          <div className="flex items-center gap-2 shrink-0">
            <Award size={15} className="text-gold" />
            <span className="section-heading">Certifications</span>
          </div>
        </div>
      </ScrollReveal>

      {certifications.length === 0 ? (
        <ScrollReveal delay={0.06}>
          <PaperCard className="p-6">
            <p className="font-mono text-xs text-ink-faint text-center">
              Certifications coming soon — add them in <code>src/data/experience.ts</code>
            </p>
          </PaperCard>
        </ScrollReveal>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.name} delay={i * 0.05}>
              <PaperCard className="p-5" tilt={false}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-display font-bold text-ink">{cert.name}</p>
                  {cert.status === 'in-progress' && (
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-sm"
                      style={{ color: '#9a6b2f', background: 'rgba(154,107,47,0.1)', border: '1px solid rgba(154,107,47,0.3)' }}>
                      In Progress
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-gold-dark mb-1">{cert.issuer}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="font-mono text-xs text-ink-faint">{cert.year}</p>
                  {cert.pdf && (
                    <a
                      href={toSrc(cert.pdf)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-mono text-xs text-navy hover:text-navy-light transition-colors"
                    >
                      <ArrowUpRight size={11} /> View Certificate
                    </a>
                  )}
                </div>
              </PaperCard>
            </ScrollReveal>
          ))}
        </div>
      )}

    </motion.div>
  )
}
