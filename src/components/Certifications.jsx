import { Award, BadgeCheck, ExternalLink } from 'lucide-react'
import { CERTIFICATIONS, ACTIVITIES } from '../data/portfolio'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <h2 className="section-title">
        Certifications &amp; <span>Activities</span>
      </h2>
      <p className="section-subtitle">
        Courses I have completed and events I have participated in.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.title} className="glass-card p-6 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shadow-md shadow-violet-600/30">
              <Award size={24} />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              {cert.issuer}
            </p>
            <h3 className="mt-1 font-display font-bold text-slate-900 dark:text-white">
              {cert.title}
            </h3>
            <div className="mt-auto pt-4">
              {cert.verify ? (
                <a
                  href={cert.verify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1.5"
                >
                  Verify Certificate <ExternalLink size={14} />
                </a>
              ) : (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  Verification link pending — add your certificate URL.
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-16 font-display text-2xl font-bold text-center text-slate-900 dark:text-white">
        Hackathons <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">&amp; Activities</span>
      </h3>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ACTIVITIES.map((a) => (
          <div key={a.title} className="glass-card p-5">
            <div className="flex items-center gap-2.5">
              <BadgeCheck size={20} className="text-violet-500 shrink-0" />
              <h4 className="font-semibold text-slate-800 dark:text-slate-100">
                {a.title}
              </h4>
            </div>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {a.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
