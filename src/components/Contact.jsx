import { useState } from 'react'
import { Mail, Github, Linkedin, Send, User, MessageSquare, Tag } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  // Mailto fallback: opens the visitor's email client with a prefilled message.
  const handleSubmit = (e) => {
    e.preventDefault()
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    const mailto = `mailto:pramodinii1506@gmail.com?subject=${encodeURIComponent(
      form.subject || 'Portfolio Contact'
    )}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <section id="contact" className="section">
      <h2 className="section-title">
        Let's <span>Connect!</span>
      </h2>
      <p className="section-subtitle">
        I'm always excited to learn, collaborate, and explore new opportunities
        in software development and emerging technologies.
      </p>

      <div className="mt-12 grid md:grid-cols-5 gap-8">
        {/* Contact info */}
        <div className="md:col-span-2 space-y-4">
          <a href={PROFILE.email} className="glass-card p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                pramodinii1506@gmail.com
              </p>
            </div>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-5 flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white">
              <Github size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">GitHub</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                github.com/pramodinin15
              </p>
            </div>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-5 flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white">
              <Linkedin size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                LinkedIn
              </p>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                pramodini-a-n
              </p>
            </div>
          </a>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="md:col-span-3 glass-card p-6 md:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="relative block">
              <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </label>
            <label className="relative block">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </label>
          </div>
          <label className="relative block">
            <Tag size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </label>
          <label className="relative block">
            <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Your Message"
              className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />
          </label>
          <button type="submit" className="btn-primary w-full sm:w-auto">
            <Send size={17} /> Send Message
          </button>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            This form opens your email client with the message prefilled — no
            message is sent silently.
          </p>
        </form>
      </div>
    </section>
  )
}
