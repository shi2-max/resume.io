export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--accent)] text-sm text-white">R</span>
          <span>resume<span className="text-[var(--accent)]">.io</span></span>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
          <a href="#features" className="hover:text-[var(--text)]">Features</a>
          <a href="#templates" className="hover:text-[var(--text)]">Templates</a>
          <a href="#privacy" className="hover:text-[var(--text)]">Privacy</a>
          <a href="#support" className="hover:text-[var(--text)]">Support</a>
        </nav>
        <p className="text-sm text-[var(--muted)]">© 2026 resume.io</p>
      </div>
    </footer>
  )
}
