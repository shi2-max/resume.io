import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, ArrowRight, Download, Expand, ImagePlus, Plus, Save, Trash2 } from 'lucide-react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import VoiceField from '../components/VoiceField.jsx'
import useAuth from '../hooks/useAuth.js'

const blankProject = () => ({
  name: '', technologies: '', description: '', highlights: '', features: '', challenges: '', solution: '', github: '', live: '',
})

const blankResume = () => ({
  resumeTitle: 'My Professional Resume',
  personalInformation: { fullName: '', email: '', phone: '', location: '', github: '', linkedin: '', portfolio: '', photo: '' },
  careerObjective: '',
  technicalSkills: { ProgrammingLanguages: '', Frontend: '', Backend: '', Databases: '', Tools: '', Other: '' },
  projects: [blankProject()],
  education: [{ institution: '', degree: '', branch: '', startYear: '', graduationYear: '', grade: '' }],
  experience: { internship: '', work: '' },
  certifications: [],
  achievements: '',
  languages: '',
  selectedTemplate: 'modern',
})

const steps = ['Basic Information', 'Personal Details', 'Career Objective', 'Technical Skills', 'Projects', 'Education', 'Experience']

function PhotoUpload({ personal, onUpload, setEmail, setPhoto }) {
  return (
    <div>
      <VoiceField label="Gmail ID / Email address" type="email" value={personal.email} onChange={setEmail} multiline={false} />
      <p className="mt-5 mb-2 text-sm font-semibold">Profile photograph</p>
      {personal.photo ? (
        <div className="flex items-center gap-4 rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
          <img src={personal.photo} alt="Profile preview" className="h-20 w-20 rounded-xl object-cover" />
          <div className="flex gap-2">
            <label className="cursor-pointer rounded-lg border px-3 py-2 text-xs font-bold" style={{ borderColor: 'var(--border)' }}>Change<input type="file" accept="image/jpeg,image/png" onChange={onUpload} className="hidden" /></label>
            <button type="button" onClick={() => setPhoto('')} className="rounded-lg border px-3 py-2 text-xs font-bold text-red-500" style={{ borderColor: 'var(--border)' }}>Remove</button>
          </div>
        </div>
      ) : (
        <label className="grid cursor-pointer min-h-40 place-items-center rounded-xl border border-dashed text-center" style={{ borderColor: 'var(--border)', background: 'var(--surface-soft)' }}>
          <span><span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><ImagePlus size={20} /></span><span className="mt-3 block text-sm font-bold">Upload JPG or PNG</span><span className="mt-1 block text-xs text-[var(--muted)]">Maximum 5 MB</span></span>
          <input type="file" accept="image/jpeg,image/png" onChange={onUpload} className="hidden" />
        </label>
      )}
    </div>
  )
}

function ProjectEditor({ resume, setResume }) {
  const updateProject = (index, key, value) => {
    const projects = resume.projects.map((project, projectIndex) => projectIndex === index ? { ...project, [key]: value } : project)
    setResume({ ...resume, projects })
  }
  const moveProject = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= resume.projects.length) return
    const projects = [...resume.projects]
    ;[projects[index], projects[target]] = [projects[target], projects[index]]
    setResume({ ...resume, projects })
  }
  return (
    <div className="space-y-6">
      {resume.projects.map((project, index) => (
        <article key={index} className="rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
          <div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Project {index + 1}</h2><div className="flex gap-2"><button type="button" onClick={() => moveProject(index, -1)} className="text-xs text-[var(--muted)]">↑</button><button type="button" onClick={() => moveProject(index, 1)} className="text-xs text-[var(--muted)]">↓</button><button type="button" onClick={() => setResume({ ...resume, projects: resume.projects.filter((_, projectIndex) => projectIndex !== index) })} className="text-red-500"><Trash2 size={15} /></button></div></div>
          <div className="space-y-4">
            <VoiceField label="Project name" value={project.name} onChange={(value) => updateProject(index, 'name', value)} multiline={false} />
            <VoiceField label="Technologies used" value={project.technologies} onChange={(value) => updateProject(index, 'technologies', value)} multiline={false} />
            <VoiceField label="Project description" value={project.description} onChange={(value) => updateProject(index, 'description', value)} />
            <VoiceField label="Project highlights" value={project.highlights} onChange={(value) => updateProject(index, 'highlights', value)} />
            <VoiceField label="Specific features you developed" value={project.features} onChange={(value) => updateProject(index, 'features', value)} />
            <VoiceField label="Challenges faced" value={project.challenges} onChange={(value) => updateProject(index, 'challenges', value)} />
            <VoiceField label="How you solved them" value={project.solution} onChange={(value) => updateProject(index, 'solution', value)} />
            <VoiceField label="GitHub repository URL" value={project.github} onChange={(value) => updateProject(index, 'github', value)} multiline={false} />
            <VoiceField label="Live project URL (optional)" value={project.live} onChange={(value) => updateProject(index, 'live', value)} multiline={false} />
          </div>
        </article>
      ))}
      <button type="button" onClick={() => setResume({ ...resume, projects: [...resume.projects, blankProject()] })} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-3 text-sm font-bold text-[var(--accent)]" style={{ borderColor: 'var(--border)' }}><Plus size={16} /> Add another project</button>
    </div>
  )
}

function EducationEditor({ resume, setResume }) {
  const update = (index, key, value) => {
    const education = resume.education.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item)
    setResume({ ...resume, education })
  }
  return (
    <div className="space-y-5">
      {resume.education.map((item, index) => (
        <article key={index} className="space-y-4 rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
          <VoiceField label="Institution name" value={item.institution} onChange={(value) => update(index, 'institution', value)} multiline={false} />
          <VoiceField label="Degree or qualification" value={item.degree} onChange={(value) => update(index, 'degree', value)} multiline={false} />
          <VoiceField label="Branch or specialization" value={item.branch} onChange={(value) => update(index, 'branch', value)} multiline={false} />
          <div className="grid grid-cols-2 gap-3"><VoiceField label="Start year" value={item.startYear} onChange={(value) => update(index, 'startYear', value)} multiline={false} /><VoiceField label="Graduation year" value={item.graduationYear} onChange={(value) => update(index, 'graduationYear', value)} multiline={false} /></div>
          <VoiceField label="CGPA or percentage (optional)" value={item.grade} onChange={(value) => update(index, 'grade', value)} multiline={false} />
        </article>
      ))}
      <button type="button" onClick={() => setResume({ ...resume, education: [...resume.education, { institution: '', degree: '', branch: '', startYear: '', graduationYear: '', grade: '' }] })} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-3 text-sm font-bold text-[var(--accent)]" style={{ borderColor: 'var(--border)' }}><Plus size={16} /> Add education</button>
    </div>
  )
}

function ResumeWorkspace({ resume, setResume, previewRef }) {
  const [fullscreen, setFullscreen] = useState(false)
  const templates = [
    ['modern', 'Modern Professional'],
    ['minimal', 'Minimal Clean'],
    ['corporate', 'Corporate Classic'],
    ['creative', 'Creative Designer'],
    ['student', 'Student / Fresher'],
  ]
  return (
    <section className={`${fullscreen ? 'fixed inset-0 z-[70] overflow-auto p-4' : 'rounded-2xl border p-4'} bg-[var(--surface-soft)]`} style={fullscreen ? {} : { borderColor: 'var(--border)' }}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <select value={resume.selectedTemplate} onChange={(event) => setResume({ ...resume, selectedTemplate: event.target.value })} className="rounded-lg border px-3 py-2 text-sm font-semibold" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
          {templates.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button type="button" onClick={() => setFullscreen((value) => !value)} className="grid h-9 w-9 place-items-center rounded-lg border" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }} title="Toggle full screen"><Expand size={16} /></button>
      </div>
      <div className="overflow-auto pb-4">
        <ResumePreview resume={resume} previewRef={previewRef} />
      </div>
    </section>
  )
}

function ResumePreview({ resume, previewRef }) {
  const personal = resume.personalInformation
  const skills = Object.values(resume.technicalSkills).filter(Boolean).join(' · ')
  const isCreative = resume.selectedTemplate === 'creative'
  const isCorporate = resume.selectedTemplate === 'corporate'
  return (
    <article ref={previewRef} className="mx-auto min-h-[297mm] w-[210mm] max-w-full p-[14mm] shadow-2xl" style={{ backgroundColor: '#ffffff', color: '#0f172a', fontFamily: isCreative ? 'Georgia, serif' : 'Inter, sans-serif' }}>
      <header className={`border-b pb-5 ${isCorporate ? 'text-center' : 'flex items-start gap-5'}`} style={{ borderColor: '#ddd6fe' }}>
        {personal.photo && <img src={personal.photo} alt="" className="h-24 w-24 rounded-full object-cover" crossOrigin="anonymous" />}
        <div>
          <h1 className="text-3xl font-bold">{personal.fullName || 'Your Full Name'}</h1>
          <p className="mt-2 text-sm" style={{ color: '#6d28d9' }}>{[personal.location, personal.email, personal.phone].filter(Boolean).join(' · ')}</p>
          <p className="mt-1 text-xs" style={{ color: '#64748b' }}>{[personal.github, personal.linkedin, personal.portfolio].filter(Boolean).join(' · ')}</p>
        </div>
      </header>
      {resume.careerObjective && <PreviewSection title="Career Objective"><p className="text-sm leading-6">{resume.careerObjective}</p></PreviewSection>}
      {skills && <PreviewSection title="Technical Skills"><p className="text-sm leading-6">{skills}</p></PreviewSection>}
      {resume.projects.some((project) => project.name) && <PreviewSection title="Projects">{resume.projects.filter((project) => project.name).map((project, index) => (
        <div key={index} className="mb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-sm font-bold">{project.name}</h3>{project.technologies && <p className="text-xs" style={{ color: '#6d28d9' }}>{project.technologies}</p>}</div>
          {project.description && <p className="mt-1 text-sm leading-6">{project.description}</p>}
          {project.features && <p className="mt-1 text-sm"><span className="font-semibold">Features:</span> {project.features}</p>}
          {project.highlights && <p className="mt-1 text-sm"><span className="font-semibold">Highlights:</span> {project.highlights}</p>}
          {project.challenges && <p className="mt-1 text-sm"><span className="font-semibold">Challenges:</span> {project.challenges}</p>}
          {project.solution && <p className="mt-1 text-sm"><span className="font-semibold">Solution:</span> {project.solution}</p>}
          {(project.github || project.live) && <p className="mt-1 text-xs" style={{ color: '#6d28d9' }}>{[project.github, project.live].filter(Boolean).join(' · ')}</p>}
        </div>
      ))}</PreviewSection>}
      {resume.education.some((item) => item.institution) && <PreviewSection title="Education">{resume.education.filter((item) => item.institution).map((item, index) => (
        <div key={index} className="mb-3"><div className="flex justify-between gap-3"><h3 className="text-sm font-bold">{item.degree}{item.branch ? ` — ${item.branch}` : ''}</h3><p className="text-xs">{[item.startYear, item.graduationYear].filter(Boolean).join(' - ')}</p></div><p className="mt-1 text-sm">{item.institution}{item.grade ? ` · ${item.grade}` : ''}</p></div>
      ))}</PreviewSection>}
      {(resume.experience.internship || resume.experience.work) && <PreviewSection title="Experience">{resume.experience.internship && <p className="mb-2 text-sm leading-6"><span className="font-semibold">Internship:</span> {resume.experience.internship}</p>}{resume.experience.work && <p className="text-sm leading-6"><span className="font-semibold">Work:</span> {resume.experience.work}</p>}</PreviewSection>}
      {resume.certifications.length > 0 && <PreviewSection title="Certifications"><p className="text-sm">{resume.certifications.join(' · ')}</p></PreviewSection>}
      {resume.achievements && <PreviewSection title="Achievements"><p className="text-sm leading-6">{resume.achievements}</p></PreviewSection>}
      {resume.languages && <PreviewSection title="Languages"><p className="text-sm">{resume.languages}</p></PreviewSection>}
    </article>
  )
}

function PreviewSection({ title, children }) {
  return <section className="mt-6"><h2 className="border-b pb-2 text-sm font-bold uppercase tracking-[0.16em]" style={{ borderColor: '#ddd6fe', color: '#6d28d9' }}>{title}</h2><div className="mt-3">{children}</div></section>
}

export default function Builder() {
  const { id } = useParams()
  const { request, API } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [resume, setResume] = useState(blankResume)
  const [saving, setSaving] = useState(false)
  const previewRef = useRef(null)

  useEffect(() => {
    if (!id) return
    request(`/api/resumes/${id}`).then(setResume).catch((error) => toast.error(error.message))
  }, [id, request])

  const setPersonal = (key, value) => setResume((current) => ({
    ...current,
    personalInformation: { ...current.personalInformation, [key]: value },
  }))
  const setSkill = (key, value) => setResume((current) => ({
    ...current,
    technicalSkills: { ...current.technicalSkills, [key]: value },
  }))

  const save = async () => {
    setSaving(true)
    try {
      const data = await request(id ? `/api/resumes/${id}` : '/api/resumes', {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify(resume),
      })
      toast.success('Resume saved')
      if (!id) navigate(`/builder/${data._id}`, { replace: true })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setSaving(false)
    }
  }

  const downloadPdf = async () => {
    if (!previewRef.current) return
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      })
      const pdf = new jsPDF('p', 'mm', 'a4')
      const height = (canvas.height * 210) / canvas.width
      let offset = 0
      while (offset < height) {
        if (offset > 0) pdf.addPage()
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, -offset, 210, height)
        offset += 297
      }
      pdf.save(`${resume.personalInformation.fullName || 'resume'}.pdf`)
      toast.success('PDF downloaded')
    } catch (error) {
      console.error('PDF generation failed:', error)
      toast.error('Could not generate the PDF')
    }
  }

  const uploadPhoto = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error('Choose a JPG or PNG image under 5 MB')
      return
    }
    const form = new FormData()
    form.append('image', file)
    try {
      const data = await request('/api/uploads/profile', { method: 'POST', body: form })
      setPersonal('photo', `${API}${data.url}`)
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
      <div className="mb-5 flex items-center justify-between">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-sm font-semibold text-[var(--muted)]"><ArrowLeft size={17} /> Dashboard</button>
        <div className="flex gap-2">
          <button onClick={save} disabled={saving} className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold" style={{ borderColor: 'var(--border)' }}><Save size={16} /> {saving ? 'Saving...' : 'Save'}</button>
          <button onClick={downloadPdf} className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-white"><Download size={16} /> PDF</button>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-[470px_1fr]">
        <section className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <div className="mb-6">
            <div className="mb-3 flex justify-between text-xs font-bold"><span>Step {step + 1} of {steps.length}</span><span className="text-[var(--accent)]">{steps[step]}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-soft)]"><div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
          </div>
          <h1 className="text-2xl font-bold">{steps[step]}</h1>
          <p className="mt-2 mb-6 text-sm text-[var(--muted)]">Use clear, factual details. You can edit this section at any time.</p>
          <div className="space-y-5">
            {step === 0 && (
              <PhotoUpload personal={resume.personalInformation} onUpload={uploadPhoto} setEmail={(value) => setPersonal('email', value)} setPhoto={(value) => setPersonal('photo', value)} />
            )}
            {step === 1 && (
              <>
                <VoiceField label="Full name" value={resume.personalInformation.fullName} onChange={(value) => setPersonal('fullName', value)} multiline={false} />
                <VoiceField label="Email address" type="email" value={resume.personalInformation.email} onChange={(value) => setPersonal('email', value)} multiline={false} />
                <VoiceField label="Contact number" type="tel" value={resume.personalInformation.phone} onChange={(value) => setPersonal('phone', value)} multiline={false} />
                <VoiceField label="Current city and location" value={resume.personalInformation.location} onChange={(value) => setPersonal('location', value)} multiline={false} />
                <VoiceField label="GitHub profile URL" value={resume.personalInformation.github} onChange={(value) => setPersonal('github', value)} multiline={false} />
                <VoiceField label="LinkedIn profile URL" value={resume.personalInformation.linkedin} onChange={(value) => setPersonal('linkedin', value)} multiline={false} />
                <VoiceField label="Portfolio website (optional)" value={resume.personalInformation.portfolio} onChange={(value) => setPersonal('portfolio', value)} multiline={false} />
              </>
            )}
            {step === 2 && <VoiceField label="Tell us about yourself and what you want to achieve" value={resume.careerObjective} onChange={(careerObjective) => setResume({ ...resume, careerObjective })} placeholder="I am an aspiring software developer..." />}
            {step === 3 && Object.entries({ ProgrammingLanguages: 'Programming Languages', Frontend: 'Frontend Technologies', Backend: 'Backend Technologies', Databases: 'Databases', Tools: 'Tools and Platforms', Other: 'Other Technical Skills' }).map(([key, label]) => (
              <VoiceField key={key} label={label} value={resume.technicalSkills[key] || ''} onChange={(value) => setSkill(key, value)} placeholder="e.g. Python, React, Git" />
            ))}
            {step === 4 && <ProjectEditor resume={resume} setResume={setResume} />}
            {step === 5 && <EducationEditor resume={resume} setResume={setResume} />}
            {step === 6 && (
              <>
                <VoiceField label="Internship experience" value={resume.experience.internship || ''} onChange={(internship) => setResume({ ...resume, experience: { ...resume.experience, internship } })} />
                <VoiceField label="Work experience" value={resume.experience.work || ''} onChange={(work) => setResume({ ...resume, experience: { ...resume.experience, work } })} />
                <VoiceField label="Certifications" value={resume.certifications.join('\n')} onChange={(value) => setResume({ ...resume, certifications: value.split('\n').filter(Boolean) })} />
                <VoiceField label="Achievements" value={resume.achievements} onChange={(achievements) => setResume({ ...resume, achievements })} />
                <VoiceField label="Languages known" value={resume.languages} onChange={(languages) => setResume({ ...resume, languages })} />
              </>
            )}
          </div>
          <div className="mt-8 flex justify-between">
            <button disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold disabled:opacity-40" style={{ borderColor: 'var(--border)' }}><ArrowLeft size={16} /> Back</button>
            {step < steps.length - 1 ? <button onClick={() => setStep((value) => value + 1)} className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white">Next <ArrowRight size={16} /></button> : <button onClick={save} className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white"><Save size={16} /> Finish</button>}
          </div>
        </section>
        <ResumeWorkspace resume={resume} setResume={setResume} previewRef={previewRef} />
      </div>
    </main>
  )
}
