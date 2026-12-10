import { Briefcase, CheckCircle2 } from 'lucide-react'
import { EXPERIENCE } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">
        Internship <span>Experience</span>
      </h2>
      <p className="section-subtitle">
        Practical industry experience I have gained.
      </p>

      <div className="mt-12 relative max-w-3xl mx-auto">
        <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500 to-blue-500 hidden sm:block" />
        <div className="relative sm:pl-20">
          <div className="hidden sm:flex absolute left-0 top-1 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 items-center justify-center text-white shadow-lg shadow-violet-600/40">
            <Briefcase size={26} />
          </div>
          <div className="glass-card p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                {EXPERIENCE.role}
              </h3>
              <span className="chip">{EXPERIENCE.period}</span>
            </div>
            <p className="mt-1 font-semibold text-violet-600 dark:text-violet-400">
              {EXPERIENCE.company}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {EXPERIENCE.department}
            </p>
            <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              {EXPERIENCE.description}
            </p>
            <h4 className="mt-5 font-semibold text-slate-800 dark:text-slate-100">
              Key Contributions
            </h4>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
              {EXPERIENCE.contributions.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 text-violet-500 shrink-0"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
