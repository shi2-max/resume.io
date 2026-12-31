import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import useTheme from '../hooks/useTheme.js'

const links = [
  ['Home', '/#home'],
  ['Features', '#features'],
  ['Templates', '#templates'],
  ['About', '#about'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{ borderColor: 'var(--border)', background: 'var(--nav)' }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight" style={{ color: 'var(--text)' }}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] text-lg text-white shadow-lg shadow-violet-500/20">
            R
          </span>
          <span className="text-xl">resume<span className="text-[var(--accent)]">.io</span></span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border transition hover:bg-[var(--surface-soft)]"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link to="/login" className="px-3 py-2 text-sm font-semibold" style={{ color: 'var(--text)' }}>
            Login
          </Link>
          <Link to="/register" className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]">
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border md:hidden"
          style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t px-5 py-5 md:hidden" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <nav className="flex flex-col gap-1">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface-soft)]"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-2 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-10 w-10 place-items-center rounded-full border"
              style={{ borderColor: 'var(--border)' }}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link to="/login" className="px-3 py-2 text-sm font-semibold">Login</Link>
            <Link to="/register" className="ml-auto rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
