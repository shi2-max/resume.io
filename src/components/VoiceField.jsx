import { Mic, Square } from 'lucide-react'
import useSpeechRecognition from '../hooks/useSpeechRecognition.js'

export default function VoiceField({ label, value, onChange, placeholder, multiline = true, required = false, type = 'text' }) {
  const appendTranscript = (text) => {
    onChange(`${value}${value && !value.endsWith(' ') ? ' ' : ''}${text.trim()}${text.trim().endsWith('.') ? '' : '.'}`)
  }
  const voice = useSpeechRecognition(appendTranscript)
  const inputProps = {
    value,
    onChange: (event) => onChange(event.target.value),
    placeholder,
    required,
  }

  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-sm font-semibold">
        {label}
        <button
          type="button"
          onClick={voice.listening ? voice.stop : voice.start}
          className={`grid h-9 w-9 place-items-center rounded-full border transition ${voice.listening ? 'animate-pulse border-red-300 bg-red-50 text-red-600' : 'border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]'}`}
          title={voice.supported ? (voice.listening ? 'Stop dictation' : 'Start dictation') : 'Voice input unavailable'}
          aria-label={voice.listening ? 'Stop dictation' : 'Start dictation'}
        >
          {voice.listening ? <Square size={14} fill="currentColor" /> : <Mic size={16} />}
        </button>
      </span>
      {multiline ? (
        <textarea {...inputProps} rows={5} className="w-full resize-y rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--accent)]" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text)' }} />
      ) : (
        <input {...inputProps} type={type} className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--accent)]" style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text)' }} />
      )}
      {voice.interim && <p className="mt-2 text-xs italic text-[var(--muted)]">{voice.interim}</p>}
      {voice.error && <p className="mt-2 text-xs text-red-600">{voice.error}</p>}
      {voice.listening && <p className="mt-2 text-xs font-semibold text-red-600">Listening... Speak now</p>}
    </label>
  )
}
