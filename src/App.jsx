import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  LayoutTemplate,
  Mic,
  MousePointer2,
  Play,
  Quote,
  Sparkles,
  X,
} from 'lucide-react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AuthPage from './pages/AuthPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Builder from './pages/Builder.jsx'
import useAuth from './hooks/useAuth.js'

const features = [
  ['Easy Resume Creation', 'Answer guided questions and let resume.io organize every detail.'],
  ['Voice-to-Text Input', 'Speak naturally and insert your words directly into any text field.'],
  ['Professional Templates', 'Choose polished layouts designed for modern hiring teams.'],
  ['Live Resume Preview', 'See every change immediately in a realistic resume preview.'],
  ['PDF Download', 'Export a print-ready A4 resume with no extra formatting steps.'],
  ['Project Experience Builder', 'Present projects, technologies, highlights, and challenges clearly.'],
  ['Multiple Resume Management', 'Create and manage tailored resumes for different opportunities.'],
]

const steps = [
  ['1', 'Share your story', 'Answer simple questions about your background, skills, and goals.'],
  ['2', 'Choose a template', 'Pick a professional layout and customize it as you go.'],
  ['3', 'Download & apply', 'Preview the final resume and download a polished PDF.'],
]

const testimonials = [
  ['The guided questions helped me turn scattered project details into a resume that finally felt professional.', 'Aarav Mehta', 'Frontend Developer'],
  ['I built my first resume in under 20 minutes. The live preview and clean templates made every change easy.', 'Nisha Kapoor', 'Business Analytics Student'],
  ['The project section helped me explain my work clearly instead of listing vague bullet points.', 'Rohan Verma', 'Software Engineer'],
]

function LandingPage() {
  const [previewTemplate, setPreviewTemplate] = useState(null)

  useEffect(() => {
    if (!previewTemplate) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setPreviewTemplate(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [previewTemplate])

  return (
    <main>
      <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold text-[var(--accent)]" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            <Sparkles size={14} /> Voice-powered resume builder
          </div>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-[72px]">
            Your skills. Your projects.
            <span className="block text-[var(--accent)]">Your next opportunity.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            Create a professional resume by simply answering questions or speaking naturally.
            Let resume.io present your potential.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#get-started" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-[var(--accent-dark)]">
              Build My Resume <ArrowRight size={17} />
            </a>
            <a href="#templates" className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition hover:bg-[var(--surface-soft)]" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              Explore Templates
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[510px]">
          <div className="absolute -left-5 top-16 hidden rounded-2xl border p-3 shadow-[var(--shadow)] sm:flex" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Mic size={18} /></div>
            <div className="ml-2 pr-2"><p className="text-xs font-bold">Voice ready</p><p className="text-[10px] text-[var(--muted)]">Listening...</p></div>
          </div>
          <div className="absolute -right-3 bottom-12 z-10 hidden rounded-2xl border p-3 shadow-[var(--shadow)] sm:flex" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 size={18} /></div>
            <div className="ml-2 pr-2"><p className="text-xs font-bold">Saved</p><p className="text-[10px] text-[var(--muted)]">All changes saved</p></div>
          </div>
          <ResumePreview />
        </div>
      </section>

      <section id="features" className="border-y px-5 py-20 sm:px-8" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Everything you need" title="Build a stronger resume, faster" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, copy], index) => (
              <article key={title} className="rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow)]" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  {[FileText, Mic, LayoutTemplate, MousePointer2, Download, Sparkles, LayoutTemplate][index] && (() => {
                    const Icon = [FileText, Mic, LayoutTemplate, MousePointer2, Download, Sparkles, LayoutTemplate][index]
                    return <Icon size={20} />
                  })()}
                </div>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="How it works" title="From experience to opportunity in minutes" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map(([number, title, copy]) => (
            <article key={number} className="relative rounded-2xl border p-7" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--accent)] text-sm font-bold text-white">{number}</span>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="templates" className="px-5 py-20 sm:px-8" style={{ background: 'var(--surface-soft)' }}>
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Resume templates" title="A professional look for every career stage" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {['Modern Professional', 'Minimal Clean', 'Corporate Classic'].map((name, index) => (
              <article key={name} className="group overflow-hidden rounded-2xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
                <div className="aspect-[3/4] rounded-xl p-6 transition group-hover:scale-[1.01]" style={{ background: index === 1 ? '#f7f8fa' : index === 2 ? '#f2f5f8' : 'linear-gradient(145deg,#f7f5ff,#fff)' }}>
                  <div className="mx-auto h-full max-w-[220px] bg-white p-5 text-slate-800 shadow-lg">
                    <div className="h-3 w-24 rounded bg-slate-800" /><div className="mt-2 h-1.5 w-32 rounded bg-slate-300" />
                    <div className="mt-5 grid grid-cols-[1fr_2fr] gap-3"><div className="space-y-2"><div className="h-1.5 rounded bg-violet-300" /><div className="h-1.5 rounded bg-slate-200" /></div><div className="space-y-2"><div className="h-1.5 rounded bg-slate-300" /><div className="h-1.5 rounded bg-slate-200" /></div></div>
                  </div>
                </div>
                <div className="flex items-center justify-between px-2 py-4"><h3 className="text-sm font-bold">{name}</h3><button type="button" onClick={() => setPreviewTemplate({ name, index })} className="text-xs font-bold text-[var(--accent)]">Preview</button></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {previewTemplate && <TemplatePreviewModal template={previewTemplate} onClose={() => setPreviewTemplate(null)} />}

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Student stories" title="Built with confidence. Shared with success." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map(([quote, name, role]) => (
            <article key={name} className="rounded-2xl border p-6" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              <Quote size={22} className="text-[var(--accent)]" />
              <p className="mt-5 text-sm leading-7">“{quote}”</p>
              <div className="mt-6"><p className="text-sm font-bold">{name}</p><p className="mt-1 text-xs text-[var(--muted)]">{role}</p></div>
            </article>
          ))}
        </div>
      </section>

      <FAQ />

      <section id="get-started" className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[var(--accent)] px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to tell your professional story?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">Start with the details you know. Resume.io will help you present them clearly.</p>
          <a href="#home" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[var(--accent-dark)]"><Play size={16} fill="currentColor" /> Build My Resume</a>
        </div>
      </section>
    </main>
  )
}

function TemplatePreviewModal({ template, onClose }) {
  const corporate = template.index === 2
  const minimal = template.index === 1
  const sectionHeadingClass = minimal
    ? 'border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-800'
    : corporate
      ? 'border-b border-slate-300 pb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-900'
      : 'border-b border-violet-200 pb-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700'

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="template-preview-title" className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-violet-700">Template preview</p>
            <h2 id="template-preview-title" className="mt-1 text-lg font-bold text-slate-900">{template.name}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close template preview" className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
            <X size={18} />
          </button>
        </header>
        <div className="overflow-auto bg-slate-100 p-4 sm:p-8">
          <article className={`mx-auto min-h-[680px] max-w-2xl bg-white p-8 text-slate-800 shadow-lg sm:p-12 ${minimal ? 'font-serif' : ''}`}>
            <div className={`${corporate ? 'bg-blue-950 px-6 py-7 text-center text-white' : minimal ? 'border-b-2 border-slate-900 pb-6 text-center' : 'border-l-4 border-violet-600 pl-5 pb-2'}`}>
              <h3 className={`text-3xl font-bold tracking-tight ${corporate ? 'text-white' : 'text-slate-900'}`}>Jordan Taylor</h3>
              <p className={`mt-2 text-sm font-medium ${corporate ? 'text-blue-100' : 'text-slate-600'}`}>Product Designer</p>
              <p className={`mt-3 text-xs leading-5 ${corporate ? 'text-blue-100' : 'text-slate-500'}`}>jordan.taylor@email.com · San Francisco, CA · linkedin.com/in/jordantaylor</p>
            </div>
            <div className={`mt-7 grid gap-x-8 gap-y-6 ${template.index === 0 ? 'sm:grid-cols-[1fr_2fr]' : ''}`}>
              <div className={template.index === 0 ? 'space-y-6' : 'contents'}>
                <section>
                  <h4 className={sectionHeadingClass}>Profile</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600">Thoughtful product designer who turns complex problems into clear, accessible digital experiences.</p>
                </section>
                <section>
                  <h4 className={sectionHeadingClass}>Skills</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600">Product strategy · UX research · Prototyping · Figma · Design systems</p>
                </section>
                <section>
                  <h4 className={sectionHeadingClass}>Education</h4>
                  <div className="mt-3">
                    <p className="text-sm font-bold text-slate-800">B.A. Interaction Design</p>
                    <p className="mt-1 text-sm text-slate-600">California College of the Arts · 2018</p>
                  </div>
                </section>
              </div>
              <div className={template.index === 0 ? 'space-y-6' : 'space-y-6'}>
                <section>
                  <h4 className={sectionHeadingClass}>Experience</h4>
                  <div className="mt-3">
                    <div className="flex flex-wrap justify-between gap-1">
                      <p className="text-sm font-bold text-slate-800">Senior Product Designer</p>
                      <p className="text-xs text-slate-500">2022 — Present</p>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">Northstar · San Francisco, CA</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Led end-to-end design for a customer platform, improving task completion and creating a reusable product design system.</p>
                  </div>
                </section>
                <section>
                  <h4 className={sectionHeadingClass}>Selected Project</h4>
                  <p className="mt-3 text-sm font-bold text-slate-800">Accessible Banking Redesign</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Researched customer needs and prototyped a simpler account experience, validated with usability testing.</p>
                </section>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  )
}

function ResumePreview() {
  return (
    <div className="relative rotate-[1deg] rounded-[1.25rem] border bg-white p-3 shadow-[0_30px_80px_rgba(36,32,75,.18)]" style={{ borderColor: '#e6e4ef' }}>
      <div className="aspect-[3/4] overflow-hidden rounded-lg border border-slate-100 bg-white p-6 text-slate-800 sm:p-8">
        <div className="flex items-start gap-4 border-b border-slate-200 pb-5">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">AM</div>
          <div><h3 className="text-xl font-bold">Aarav Mehta</h3><p className="mt-1 text-xs text-slate-500">Software Developer</p><p className="mt-2 text-[9px] text-slate-500">aarav@email.com · Bengaluru · github.com/aarav</p></div>
        </div>
        <div className="mt-5"><h4 className="text-xs font-bold uppercase tracking-widest text-violet-700">Profile</h4><p className="mt-2 text-[9px] leading-4 text-slate-600">Aspiring software developer focused on building useful, accessible web applications.</p></div>
        <div className="mt-5"><h4 className="text-xs font-bold uppercase tracking-widest text-violet-700">Experience</h4><div className="mt-3 flex justify-between"><p className="text-[10px] font-bold">Frontend Development Intern</p><p className="text-[8px] text-slate-500">2025</p></div><p className="mt-1 text-[9px] leading-4 text-slate-600">Built responsive interfaces and reusable React components for a customer portal.</p></div>
        <div className="mt-5"><h4 className="text-xs font-bold uppercase tracking-widest text-violet-700">Projects</h4><p className="mt-3 text-[10px] font-bold">Student Management System</p><p className="mt-1 text-[9px] leading-4 text-slate-600">React · Node.js · MongoDB</p><p className="mt-1 text-[9px] leading-4 text-slate-600">Developed a full-stack portal for managing student records and attendance.</p></div>
        <div className="mt-5"><h4 className="text-xs font-bold uppercase tracking-widest text-violet-700">Skills</h4><p className="mt-2 text-[9px] leading-4 text-slate-600">JavaScript · React · Node.js · MongoDB · Git · Tailwind CSS</p></div>
      </div>
    </div>
  )
}

function FAQ() {
  const questions = [
    ['Is resume.io free to use?', 'You can start building and previewing resumes without any setup.'],
    ['Can I use voice input?', 'Yes. Supported browsers can convert your speech directly into resume text fields.'],
    ['Can I download my resume?', 'Yes. Resume.io is designed to export print-ready PDF resumes in A4 format.'],
  ]
  return (
    <section className="border-y px-5 py-20 sm:px-8" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-10 space-y-3">
          {questions.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border px-5 py-4" style={{ borderColor: 'var(--border)' }}>
              <summary className="cursor-pointer list-none text-sm font-bold">{question}<span className="float-right text-[var(--accent)]">+</span></summary>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProtectedRoute({ children }) {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/builder" element={<ProtectedRoute><Builder /></ProtectedRoute>} />
        <Route path="/builder/:id" element={<ProtectedRoute><Builder /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Routes>
        <Route path="/" element={<Footer />} />
        <Route path="/login" element={<Footer />} />
        <Route path="/register" element={<Footer />} />
      </Routes>
    </div>
  )
}
