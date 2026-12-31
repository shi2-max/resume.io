import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Copy, Download, Edit3, FilePlus2, FileText, LayoutDashboard, LogOut, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import useAuth from '../hooks/useAuth.js'

export default function Dashboard() {
  const { request, user, logout } = useAuth()
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    request('/api/resumes').then(setResumes).catch((error) => toast.error(error.message)).finally(() => setLoading(false))
  }, [request])

  const remove = async (id) => {
    if (!window.confirm('Delete this resume?')) return
    await request(`/api/resumes/${id}`, { method: 'DELETE' })
    setResumes((items) => items.filter((item) => item._id !== id))
  }
  const duplicate = async (id) => {
    const copy = await request(`/api/resumes/${id}/duplicate`, { method: 'POST' })
    setResumes((items) => [copy, ...items])
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-6xl px-5 py-10 sm:px-8">
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-2xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <nav className="space-y-1">
            <SideLink icon={<LayoutDashboard size={18} />} label="Dashboard" active />
            <SideLink icon={<FileText size={18} />} label="My Resumes" />
            <a href="/#templates" className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface-soft)]"><Copy size={18} />Templates</a>
          </nav>
          <button onClick={() => { logout(); navigate('/') }} className="mt-5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"><LogOut size={18} /> Logout</button>
        </aside>
        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm text-[var(--muted)]">Welcome back</p><h1 className="mt-1 text-3xl font-bold">{user?.name || 'Resume Builder'}</h1></div>
            <button onClick={() => navigate('/builder')} className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white"><FilePlus2 size={18} /> Create New Resume</button>
          </div>
          {loading ? <p className="mt-10 text-[var(--muted)]">Loading resumes...</p> : resumes.length === 0 ? (
            <div className="mt-10 grid min-h-72 place-items-center rounded-2xl border border-dashed text-center" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
              <div><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]"><FileText size={24} /></div><h2 className="mt-5 text-xl font-bold">Create your first resume</h2><p className="mt-2 text-sm text-[var(--muted)]">Turn your experience into a polished resume.</p><Link to="/builder" className="mt-5 inline-block text-sm font-bold text-[var(--accent)]">Start building →</Link></div>
            </div>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {resumes.map((resume) => (
                <article key={resume._id} className="rounded-2xl border p-5" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
                  <div className="flex items-start justify-between"><div><h2 className="font-bold">{resume.resumeTitle}</h2><p className="mt-1 text-xs text-[var(--muted)]">Edited {new Date(resume.updatedAt).toLocaleDateString()}</p></div><FileText className="text-[var(--accent)]" size={22} /></div>
                  <div className="mt-6 flex gap-2">
                    <button onClick={() => navigate(`/builder/${resume._id}`)} className="flex flex-1 items-center justify-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold" style={{ borderColor: 'var(--border)' }}><Edit3 size={14} /> Edit</button>
                    <button onClick={() => duplicate(resume._id)} className="grid h-9 w-9 place-items-center rounded-lg border" style={{ borderColor: 'var(--border)' }} title="Duplicate"><Copy size={14} /></button>
                    <button onClick={() => navigate(`/builder/${resume._id}`)} className="grid h-9 w-9 place-items-center rounded-lg border" style={{ borderColor: 'var(--border)' }} title="Open and download PDF"><Download size={14} /></button>
                    <button onClick={() => remove(resume._id)} className="grid h-9 w-9 place-items-center rounded-lg border text-red-500" style={{ borderColor: 'var(--border)' }} title="Delete"><Trash2 size={14} /></button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

function SideLink({ icon, label, active }) {
  return <button className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${active ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--muted)] hover:bg-[var(--surface-soft)]'}`}>{icon}{label}</button>
}
