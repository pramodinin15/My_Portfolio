import {
  Terminal,
  Globe,
  Database,
  Boxes,
  Brain,
  Wrench,
} from 'lucide-react'
import { SKILL_GROUPS } from '../data/portfolio'

const ICONS = { Terminal, Globe, Database, Boxes, Brain, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>
      <p className="section-subtitle">
        The technologies and concepts I work with.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group) => {
          const Icon = ICONS[group.icon]
          return (
            <div key={group.category} className="glass-card p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shadow-md shadow-violet-600/30">
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white">
                  {group.category}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
