import { GraduationCap, School, Award } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'

const ICONS = { GraduationCap, School, Award }

export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section-title">
        My <span>Education</span>
      </h2>
      <p className="section-subtitle">
        My academic journey and achievements.
      </p>

      <div className="mt-12 relative max-w-3xl mx-auto">
        <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500 via-purple-500 to-blue-500 hidden sm:block" />
        <div className="space-y-8">
          {EDUCATION.map((edu) => {
            const Icon = ICONS[edu.icon]
            return (
              <div key={edu.title} className="relative sm:pl-20">
                <div className="hidden sm:flex absolute left-0 top-1 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 items-center justify-center text-white shadow-lg shadow-violet-600/40">
                  <Icon size={26} />
                </div>
                <div className="glass-card p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      {edu.title}
                    </h3>
                    {edu.period && <span className="chip">{edu.period}</span>}
                  </div>
                  <p className="mt-1.5 text-slate-500 dark:text-slate-400">
                    {edu.place}
                  </p>
                  <p className="mt-2 font-semibold text-violet-600 dark:text-violet-400">
                    {edu.score}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
