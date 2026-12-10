import { Github, ExternalLink, ListChecks, AlertCircle } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>
      <p className="section-subtitle">
        A selection of projects I have built across software development and AI.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="glass-card p-6 md:p-7 flex flex-col"
          >
            <div
              className={`h-2 w-16 rounded-full bg-gradient-to-r ${project.accent} mb-5`}
            />
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <ListChecks size={16} className="text-violet-500" /> Features
              </p>
              <ul className="mt-2 space-y-1">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="text-sm text-slate-600 dark:text-slate-400 pl-4 relative before:absolute before:left-0 before:top-1.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-violet-500"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
              {project.repo ? (
                <>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="icon-btn"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline !py-2 !px-4 text-sm"
                  >
                    View Source Code <ExternalLink size={15} />
                  </a>
                </>
              ) : (
                <p className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2">
                  <AlertCircle size={14} />
                  Repository URL pending — add the actual GitHub repo for this
                  project.
                </p>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2 !px-4 text-sm"
                >
                  Live Demo <ExternalLink size={15} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
