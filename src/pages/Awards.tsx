import { motion } from 'framer-motion'
import { Trophy, BookOpen, Users, GraduationCap, ArrowUpRight } from 'lucide-react'
import { awards, categoryMeta, categoryOrder, type AwardCategory } from '../data/awards'
import ScrollReveal from '../components/ui/ScrollReveal'
import PaperCard from '../components/ui/GlassCard'

/** Resolve a public-folder path against Vite's base URL so links work
 *  in dev (base = '/') and on GitHub Pages (base = '/portfolio/'). */
const toSrc = (path: string) =>
  path.startsWith('http') ? path
    : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.3 } },
}

const catIcons: Record<AwardCategory, typeof Trophy> = {
  academic:    BookOpen,
  competition: Trophy,
  scholarship: GraduationCap,
  leadership:  Users,
}

export default function Awards() {
  const featured = awards.filter(a => a.featured)

  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">

      <ScrollReveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-gold pt-20 mb-6">Honors &amp; distinctions</p>
        <h1 className="text-[clamp(30px,4vw,44px)] leading-[1.2] tracking-[-0.05em] mb-4">Awards &amp; Distinctions</h1>
        <p className="text-ink-muted leading-relaxed mb-10">
          Academic honors, research competitions, scholarships, and recognition for leadership
          and extracurricular achievement.
        </p>
      </ScrollReveal>

      {/* ── Featured distinctions ──────────────────── */}
      <ScrollReveal delay={0.05}>
        <div className="section-rule mb-5">
          <span className="section-heading">Featured</span>
        </div>
        <div className="border-y border-rule divide-y divide-rule mb-14">
          {featured.map(a => (
            <div
              key={a.id}
              className="flex items-baseline justify-between gap-4 py-2.5"
            >
              <span className="font-display text-[15px] text-ink leading-snug">{a.title}</span>
              <span className="font-mono text-xs text-gold-dark whitespace-nowrap shrink-0">
                {a.highlight}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* ── Grouped sections ───────────────────────── */}
      {categoryOrder.map(cat => {
        const meta  = categoryMeta[cat]
        const Icon  = catIcons[cat]
        const items = awards.filter(a => a.category === cat)
        if (items.length === 0) return null

        return (
          <section key={cat} className="mb-12">
            <ScrollReveal>
              <div className="section-rule mb-6">
                <div className="flex items-center gap-2 shrink-0">
                  <Icon size={15} className="text-gold" />
                  <span className="section-heading">{meta.label}</span>
                </div>
              </div>
            </ScrollReveal>

            <div className="space-y-4">
              {items.map((award, i) => (
                <ScrollReveal key={award.id} delay={i * 0.06}>
                  <PaperCard className="p-5" accent={meta.color} tilt={false}>
                    <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                      <div>
                        <h2 className="font-display font-bold text-lg text-ink leading-snug">
                          {award.title}
                        </h2>
                        <p className="font-mono text-xs text-ink-faint mt-0.5">
                          {award.org} · {award.year}
                        </p>
                      </div>
                      {award.highlight && (
                        <span
                          className="font-mono text-xs font-bold px-2 py-0.5 rounded-sm shrink-0"
                          style={{ color: meta.color, background: `${meta.color}12`, border: `1px solid ${meta.color}30` }}
                        >
                          {award.highlight}
                        </span>
                      )}
                    </div>

                    <div className="h-px my-2" style={{ background: 'rgba(46,97,90,0.10)' }} />

                    <p className="text-ink-muted text-sm leading-relaxed">{award.description}</p>

                    {award.link && (
                      <a
                        href={toSrc(award.link)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-navy hover:text-navy-light transition-colors mt-2"
                      >
                        <ArrowUpRight size={11} /> {award.link.endsWith('.pdf') ? 'Slides' : 'View'}
                      </a>
                    )}
                  </PaperCard>
                </ScrollReveal>
              ))}
            </div>
          </section>
        )
      })}

    </motion.div>
  )
}
