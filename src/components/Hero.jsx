import { useEffect, useState } from 'react'
import { Download, FolderOpen, Mail, Github, Linkedin, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const ROLES = [
  'Python Developer',
  'Full-Stack Developer',
  'AI & Machine Learning Enthusiast',
  'Data Analytics Enthusiast',
  'Generative AI Explorer',
]

function useTyping(words) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex % words.length]
    const speed = deleting ? 45 : 90
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1)
        setText(next)
        if (next === word) setTimeout(() => setDeleting(true), 1400)
      } else {
        const next = word.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDeleting(false)
          setWordIndex((i) => i + 1)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words])

  return text
}

export default function Hero() {
  const typed = useTyping(ROLES)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-10 overflow-hidden"
    >
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/20 dark:bg-violet-600/25 blur-[120px] animate-blob" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[450px] h-[450px] rounded-full bg-blue-600/20 dark:bg-blue-600/25 blur-[120px] animate-blob [animation-delay:4s]" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-8 items-center w-full">
        {/* Text */}
        <div className="animate-fade-up">
          <p className="text-violet-600 dark:text-violet-400 font-semibold mb-3">
            Hello, I'm
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
            Pramodini{' '}
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              A N
            </span>
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-200">
            Computer Science Engineering Student | Python Developer | AI &amp;
            Machine Learning Enthusiast
          </p>
          <p className="mt-3 text-xl md:text-2xl font-semibold text-violet-600 dark:text-violet-400 h-8">
            <span className="typing-caret">{typed}</span>
          </p>
          <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            {PROFILE.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              <FolderOpen size={18} /> Explore My Projects
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Pramodini_A_N_Resume.pdf"
              className="btn-outline"
            >
              <Download size={18} /> Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              <Send size={18} /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="icon-btn"
            >
              <Github size={20} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="icon-btn"
            >
              <Linkedin size={20} />
            </a>
            <a href={PROFILE.email} aria-label="Email" className="icon-btn">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="flex justify-center md:justify-end animate-fade-up [animation-delay:200ms]">
          <div className="gradient-border animate-float shadow-2xl shadow-violet-600/30">
            <img
              src={PROFILE.photo}
              alt="Pramodini A N"
              className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover object-top rounded-[1.4rem] block"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
