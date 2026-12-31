import { useEffect, useRef, useState } from 'react'

export default function useSpeechRecognition(onTranscript) {
  const recognitionRef = useRef(null)
  const onTranscriptRef = useRef(onTranscript)
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition
  const [supported] = useState(() => Boolean(SpeechRecognitionApi))
  const [error, setError] = useState(() => supported ? '' : 'Voice input is unavailable in this browser.')

  useEffect(() => {
    onTranscriptRef.current = onTranscript
  }, [onTranscript])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return
    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'
    recognition.onresult = (event) => {
      let interimText = ''
      let finalText = ''
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const text = event.results[index][0].transcript
        if (event.results[index].isFinal) finalText += text
        else interimText += text
      }
      setInterim(interimText)
      if (finalText) onTranscriptRef.current(finalText)
    }
    recognition.onend = () => setListening(false)
    recognition.onerror = (event) => {
      setListening(false)
      setError(event.error === 'not-allowed' ? 'Microphone permission was denied.' : `Voice input error: ${event.error}`)
    }
    recognitionRef.current = recognition
    return () => {
      recognition.onresult = null
      recognition.onerror = null
      recognition.onend = null
      recognition.abort()
      if (recognitionRef.current === recognition) recognitionRef.current = null
    }
  }, [])

  const start = () => {
    setError('')
    if (!recognitionRef.current) return
    try {
      recognitionRef.current.start()
      setListening(true)
    } catch {
      setListening(true)
    }
  }

  const stop = () => {
    recognitionRef.current?.stop()
    setListening(false)
  }

  return { listening, interim, error, start, stop, supported }
}
