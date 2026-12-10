import { Code2, Layers, Brain, Puzzle, BookOpen } from 'lucide-react'
import { ABOUT_TEXT, HIGHLIGHTS, PROFILE } from '../data/portfolio'

const ICONS = {
  Code2,
  Layers,
  Brain,
  Puzzle,
  BookOpen,
}

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">
        About <span>Me</span>
      </h2>
      <p className="section-subtitle">
        Get to know more about my background, interests and what drives me.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
          {ABOUT_TEXT.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="flex justify-center">
          <div className="gradient-border shadow-2xl shadow-violet-600/20">
            <img
              src={PROFILE.photo}
              alt="Pramodini A N"
              className="w-64 h-72 object-cover object-top rounded-[1.4rem] block"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
        {HIGHLIGHTS.map((h) => {
          const Icon = ICONS[h.icon]
          return (
            <div
              key={h.title}
              className="glass-card p-5 text-center"
            >
              <div className="w-11 h-11 mx-auto rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-violet-600/30">
                <Icon size={22} />
              </div>
              <p className="mt-3 font-semibold text-sm text-slate-800 dark:text-slate-100">
                {h.title}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
