import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, User } from 'lucide-react'
import useAuth from '../hooks/useAuth.js'

export default function AuthPage({ mode = 'login' }) {
  const register = mode === 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { authenticate, loading } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      await authenticate(register ? '/api/auth/register' : '/api/auth/login', form)
      toast.success(register ? 'Account created' : 'Welcome back')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-[calc(100vh-80px)] place-items-center px-5 py-12">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[2rem] border shadow-[var(--shadow)] md:grid-cols-[.9fr_1.1fr]" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
        <div className="hidden bg-[var(--accent)] p-10 text-white md:flex md:flex-col md:justify-between">
          <div><div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-xl font-bold">R</div><p className="mt-8 text-3xl font-bold leading-tight">Build a resume that gets noticed.</p></div>
          <p className="text-sm leading-6 text-white/75">Guided questions, voice dictation, and professional templates—all in one place.</p>
        </div>
        <form onSubmit={onSubmit} className="p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">{register ? 'Create account' : 'Welcome back'}</p>
          <h1 className="mt-3 text-3xl font-bold">{register ? 'Start your resume' : 'Log in to resume.io'}</h1>
          <div className="mt-8 space-y-5">
            {register && <Field icon={<User size={18} />} label="Full name" type="text" value={form.name} onChange={(value) => setForm({ ...form, name: value })} placeholder="Aarav Mehta" />}
            <Field icon={<Mail size={18} />} label="Email address" type="email" value={form.email} onChange={(value) => setForm({ ...form, email: value })} placeholder="you@example.com" />
            <Field icon={<LockKeyhole size={18} />} label="Password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(value) => setForm({ ...form, password: value })} placeholder="At least 8 characters" action={<button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>} />
          </div>
          <button disabled={submitting || loading} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3.5 text-sm font-bold text-white disabled:opacity-60">
            {submitting ? 'Please wait...' : register ? 'Create Account' : 'Login'} <ArrowRight size={17} />
          </button>
          <p className="mt-6 text-center text-sm text-[var(--muted)]">
            {register ? 'Already have an account?' : 'New to resume.io?'}{' '}
            <Link to={register ? '/login' : '/register'} className="font-bold text-[var(--accent)]">{register ? 'Log in' : 'Create account'}</Link>
          </p>
        </form>
      </div>
    </main>
  )
}

function Field({ icon, label, type, value, onChange, placeholder, action }) {
  return (
    <label className="block"><span className="mb-2 block text-sm font-semibold">{label}</span>
      <span className="flex items-center rounded-xl border px-3" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
        <span className="text-[var(--muted)]">{icon}</span>
        <input required type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full bg-transparent px-3 py-3 outline-none" />
        {action && <span className="text-[var(--muted)]">{action}</span>}
      </span>
    </label>
  )
}
