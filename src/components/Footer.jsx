import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 py-10 px-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <p className="font-display font-bold text-lg text-slate-900 dark:text-white">
            Pramodini A N
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Computer Science Engineering Student
          </p>
        </div>

        <div className="flex gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="icon-btn"
          >
            <Github size={18} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="icon-btn"
          >
            <Linkedin size={18} />
          </a>
          <a href={PROFILE.email} aria-label="Email" className="icon-btn">
            <Mail size={18} />
          </a>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
        © {new Date().getFullYear()} Pramodini A N. All rights reserved. Made
        with <Heart size={13} className="text-violet-500" /> and code.
      </p>
    </footer>
  )
}
