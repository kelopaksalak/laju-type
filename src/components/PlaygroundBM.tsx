import { useState, useEffect, useRef } from 'react'
import { generateWordsBM } from '../lib/words-bm'
import { navigate } from '../App'

type Status = 'idle' | 'running' | 'finished'
type Mode = 'timed' | 'errors'

interface Theme {
  name: string
  bg: string
  text: string
  correct: string
  incorrect: string
  untyped: string
  cursor: string
  muted: string
  subtle: string
  dim: string
  hover: string
  accent: string
  dot: string
}

const THEMES: Theme[] = [
  {
    name: 'dark',
    bg: 'bg-zinc-950',
    text: 'text-zinc-100',
    correct: 'text-green-400',
    incorrect: 'text-red-400',
    untyped: 'text-zinc-700',
    cursor: 'text-zinc-300',
    muted: 'text-zinc-600',
    subtle: 'text-zinc-500',
    dim: 'text-zinc-800',
    hover: 'hover:text-zinc-300',
    accent: 'text-zinc-100',
    dot: 'bg-zinc-500',
  },
  {
    name: 'rose',
    bg: 'bg-rose-950',
    text: 'text-rose-100',
    correct: 'text-rose-400',
    incorrect: 'text-orange-400',
    untyped: 'text-rose-800',
    cursor: 'text-rose-300',
    muted: 'text-rose-700',
    subtle: 'text-rose-600',
    dim: 'text-rose-900',
    hover: 'hover:text-rose-300',
    accent: 'text-rose-100',
    dot: 'bg-rose-500',
  },
  {
    name: 'retro',
    bg: 'bg-amber-950',
    text: 'text-amber-100',
    correct: 'text-amber-400',
    incorrect: 'text-red-400',
    untyped: 'text-amber-800',
    cursor: 'text-amber-300',
    muted: 'text-amber-700',
    subtle: 'text-amber-600',
    dim: 'text-amber-900',
    hover: 'hover:text-amber-300',
    accent: 'text-amber-100',
    dot: 'bg-amber-500',
  },
  {
    name: 'ocean',
    bg: 'bg-slate-950',
    text: 'text-slate-100',
    correct: 'text-cyan-400',
    incorrect: 'text-rose-400',
    untyped: 'text-slate-700',
    cursor: 'text-slate-300',
    muted: 'text-slate-600',
    subtle: 'text-slate-500',
    dim: 'text-slate-800',
    hover: 'hover:text-slate-300',
    accent: 'text-slate-100',
    dot: 'bg-slate-500',
  },
  {
    name: 'violet',
    bg: 'bg-violet-950',
    text: 'text-violet-100',
    correct: 'text-emerald-400',
    incorrect: 'text-red-400',
    untyped: 'text-violet-700',
    cursor: 'text-violet-300',
    muted: 'text-violet-600',
    subtle: 'text-violet-500',
    dim: 'text-violet-800',
    hover: 'hover:text-violet-300',
    accent: 'text-violet-100',
    dot: 'bg-violet-500',
  },
]

const TIME_OPTIONS = [15, 30, 45, 60]
const ERROR_LEVELS = [
  { id: 'easy' as const, label: 'easy', maxErrors: 10 },
  { id: 'medium' as const, label: 'medium', maxErrors: 7 },
  { id: 'hard' as const, label: 'hard', maxErrors: 4 },
  { id: 'extreme' as const, label: 'extreme', maxErrors: 1 },
]
const WORDS_PER_BATCH = 200
const WORDS_PER_ROW = 8
const ROWS = 4

export default function PlaygroundBM() {
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem('laju-theme')
    return saved ? parseInt(saved) : 0
  })
  const theme = THEMES[themeIndex]

  const [mode, setMode] = useState<Mode>('timed')

  const [duration, setDuration] = useState(() => {
    const saved = localStorage.getItem('laju-duration')
    return saved ? parseInt(saved) : 30
  })
  const [errorLevel, setErrorLevel] = useState(() => {
    const saved = localStorage.getItem('laju-error-level')
    return saved ? parseInt(saved) : 0
  })
  const currentLevel = ERROR_LEVELS[errorLevel]

  const [words, setWords] = useState(() => generateWordsBM(WORDS_PER_BATCH))
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [wordResults, setWordResults] = useState<Record<number, boolean>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [timeLeft, setTimeLeft] = useState(duration)
  const [correctChars, setCorrectChars] = useState(0)
  const [incorrectChars, setIncorrectChars] = useState(0)
  const [wrongWords, setWrongWords] = useState(0)
  const wrongWordsRef = useRef(0)

  const containerRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef(status)
  statusRef.current = status

  useEffect(() => {
    containerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (status !== 'running') return
    const id = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setStatus('finished')
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [status])

  useEffect(() => {
    if (status === 'running' && currentWordIndex >= WORDS_PER_ROW * ROWS) {
      setTyped('')
      setStatus('finished')
    }
  }, [status, currentWordIndex])

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Tab') {
      e.preventDefault()
      restart()
      return
    }
    if (statusRef.current === 'finished') return
    if (statusRef.current === 'idle') {
      setStatus('running')
    }

    const currentWord = words[currentWordIndex]

    if (e.key === ' ') {
      e.preventDefault()
      if (typed.length === 0) return

      const correct = typed === currentWord
      setWordResults(r => ({ ...r, [currentWordIndex]: correct }))
      if (!correct && mode === 'errors') {
        wrongWordsRef.current++
        setWrongWords(wrongWordsRef.current)
        if (wrongWordsRef.current >= currentLevel.maxErrors) {
          setTyped('')
          setStatus('finished')
          return
        }
      }
      setTyped('')
      setCurrentWordIndex(i => i + 1)
    } else if (e.key === 'Backspace') {
      if (typed.length === 0) return
      const lastChar = typed[typed.length - 1]
      const expectedChar = currentWord[typed.length - 1]
      if (lastChar === expectedChar) setCorrectChars(c => c - 1)
      else setIncorrectChars(c => c - 1)
      setTyped(t => t.slice(0, -1))
    } else if (e.key.length === 1) {
      const expectedChar = currentWord[typed.length]
      if (expectedChar && e.key === expectedChar) setCorrectChars(c => c + 1)
      else setIncorrectChars(c => c + 1)
      setTyped(t => t + e.key)
    }
  }

  function restart() {
    setWords(generateWordsBM(WORDS_PER_BATCH))
    setCurrentWordIndex(0)
    setTyped('')
    setWordResults({})
    setStatus('idle')
    setTimeLeft(mode === 'errors' ? 120 : duration)
    setCorrectChars(0)
    setIncorrectChars(0)
    setWrongWords(0)
    wrongWordsRef.current = 0
    containerRef.current?.focus()
  }

  function changeTheme(index: number) {
    setThemeIndex(index)
    localStorage.setItem('laju-theme', String(index))
  }

  function changeDuration(t: number) {
    setDuration(t)
    setWords(generateWordsBM(WORDS_PER_BATCH))
    setCurrentWordIndex(0)
    setTyped('')
    setWordResults({})
    setStatus('idle')
    setTimeLeft(t)
    setCorrectChars(0)
    setIncorrectChars(0)
    setWrongWords(0)
    wrongWordsRef.current = 0
    localStorage.setItem('laju-duration', String(t))
    containerRef.current?.focus()
  }

  function changeErrorLevel(index: number) {
    setErrorLevel(index)
    setWords(generateWordsBM(WORDS_PER_BATCH))
    setCurrentWordIndex(0)
    setTyped('')
    setWordResults({})
    setStatus('idle')
    setTimeLeft(120)
    setCorrectChars(0)
    setIncorrectChars(0)
    setWrongWords(0)
    wrongWordsRef.current = 0
    localStorage.setItem('laju-error-level', String(index))
    containerRef.current?.focus()
  }

  const maxTime = mode === 'errors' ? 120 : duration
  const elapsed = maxTime - timeLeft
  const minutes = elapsed / 60
  const totalChars = correctChars + incorrectChars
  const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100

  function renderWord(word: string, index: number) {
    const isPast = index < currentWordIndex
    const isCurrent = index === currentWordIndex

    let chars: { char: string; className: string }[]

    if (isPast) {
      const correct = wordResults[index]
      chars = word.split('').map(char => ({
        char,
        className: correct ? theme.correct : theme.incorrect
      }))
    } else if (isCurrent) {
      chars = word.split('').map((char, i) => {
        if (i < typed.length) {
          return {
            char: typed[i],
            className: typed[i] === char ? theme.correct : theme.incorrect
          }
        }
        return { char, className: theme.untyped }
      })
      for (let i = word.length; i < typed.length; i++) {
        chars.push({ char: typed[i], className: theme.incorrect })
      }
      if (status !== 'finished') chars.splice(typed.length, 0, { char: '|', className: `${theme.cursor} animate-blink font-light` })
    } else {
      chars = word.split('').map(char => ({
        char,
        className: theme.untyped
      }))
    }

    return (
      <span key={index} className="mr-4">
        {chars.map((c, i) => (
          <span key={i} className={c.className}>{c.char}</span>
        ))}
      </span>
    )
  }

  const rows: { word: string; index: number }[][] = []
  for (let r = 0; r < ROWS; r++) {
    const start = r * WORDS_PER_ROW
    const end = start + WORDS_PER_ROW
    const slice = words.slice(start, end)
    if (slice.length === 0) break
    rows.push(
      slice.map((word, i) => ({
        word,
        index: start + i
      }))
    )
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`min-h-screen ${theme.bg} ${theme.text} font-mono flex flex-col items-center justify-start pt-24 p-8 outline-none select-none cursor-text transition-colors duration-300`}
    >
      <div className={`text-[34px] tracking-[0.4em] uppercase mb-10 ${theme.dim} transition-colors duration-300`}>
        laju-type (bm)
      </div>

      <div className={`${theme.muted} text-sm tabular-nums mb-6 transition-colors duration-300`}>
        {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
      </div>

      {status === 'idle' && (
        <>
          <div className="flex gap-8 mb-6">
            <button
              onClick={() => { setMode('timed'); setTimeLeft(duration); }}
              className={`text-sm uppercase tracking-widest transition-colors ${mode === 'timed' ? theme.text : theme.untyped}`}
            >
              timed
            </button>
            <button
              onClick={() => { setMode('errors'); setTimeLeft(120); }}
              className={`text-sm uppercase tracking-widest transition-colors ${mode === 'errors' ? theme.text : theme.untyped}`}
            >
              errors
            </button>
          </div>
          {mode === 'timed' ? (
            <div className="flex gap-6 mb-8">
              {TIME_OPTIONS.map(t => (
                <button
                  key={t}
                  onClick={() => changeDuration(t)}
                  className={`text-sm transition-colors ${t === duration ? theme.text : theme.untyped}`}
                >
                  {t}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex gap-6 mb-8">
              {ERROR_LEVELS.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => changeErrorLevel(i)}
                  className={`text-sm transition-colors ${i === errorLevel ? theme.text : theme.untyped}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      {status !== 'idle' && mode === 'timed' && <div className="mb-8" />}
      {status !== 'idle' && mode === 'errors' && <div className="mb-6" />}

      {status !== 'finished' ? (
        <div className="max-w-[750px] w-full px-4 mb-8">
          {rows.map((row, ri) => (
            <div key={ri} className="flex justify-center text-[26px] leading-[2.5]">
              {row.map(({ word, index }) => renderWord(word, index))}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center mb-8">
          <div className={`text-[80px] font-light ${theme.accent} mb-1 transition-colors duration-300`}>{wpm}</div>
          <div className={`${theme.muted} text-sm mb-6 transition-colors duration-300`}>wpm</div>
          <div className={`${theme.subtle} text-sm transition-colors duration-300`}>{accuracy}% accuracy</div>
          {mode === 'errors' && (
            <div className={`${theme.muted} text-sm mt-2 transition-colors duration-300`}>{currentLevel.label} · {wrongWords}/{currentLevel.maxErrors} wrong</div>
          )}
          <button
            onClick={restart}
            className={`mt-8 ${theme.muted} ${theme.hover} transition-colors text-sm`}
          >
            again
          </button>
        </div>
      )}

      {status === 'idle' && (
        <div className={`${theme.untyped} text-sm`}>type to begin · tab to reset</div>
      )}
      {status === 'running' && mode === 'timed' && (
        <div className={`${theme.dim} text-sm`}>tab to reset</div>
      )}
      {status === 'running' && mode === 'errors' && (
        <div className={`${theme.dim} text-sm`}>
          <span className={`${theme.subtle} mr-4`}>{currentLevel.maxErrors - wrongWords} words left</span>
          tab to reset
        </div>
      )}

      <div className="fixed left-8 top-1/2 -translate-y-1/2 max-[1365px]:fixed max-[1365px]:bottom-9 max-[1365px]:left-1/2 max-[1365px]:-translate-x-1/2 max-[1365px]:translate-y-0 max-[1365px]:flex-row flex flex-col gap-8">
        <button onClick={() => navigate('/')} className="group flex items-center gap-3 text-left">
          <span className={`w-4 h-4 rounded-full transition-all duration-300 opacity-40 group-hover:opacity-100 group-hover:scale-150 group-active:scale-75 ${theme.dot}`} />
          <span className={`max-[1045px]:hidden [1045px]:block text-[16px] uppercase tracking-widest leading-none transition-all duration-300 group-hover:opacity-100 group-hover:tracking-[0.15em] group-active:tracking-normal ${theme.muted}`}>english</span>
        </button>
        <button onClick={() => navigate('/bahasa')} className="group flex items-center gap-3 text-left">
          <span className={`w-4 h-4 rounded-full transition-all duration-300 scale-125 ring-1 ring-white/30 group-hover:scale-150 group-hover:ring-2 group-active:scale-75 ${theme.accent}`} />
          <span className={`max-[1045px]:hidden [1045px]:block text-[16px] uppercase tracking-widest leading-none transition-all duration-300 group-hover:tracking-[0.15em] group-active:tracking-normal ${theme.accent}`}>bahasa</span>
        </button>
      </div>

      <div className="fixed bottom-8 flex gap-4">
        {THEMES.map((t, i) => (
          <button
            key={t.name}
            onClick={() => changeTheme(i)}
            className={`w-3.5 h-3.5 rounded-full ${t.dot} transition-all duration-300 ${i === themeIndex ? 'scale-125 ring-1 ring-white/20' : 'opacity-40 hover:opacity-70'}`}
            aria-label={t.name}
          />
        ))}
      </div>
    </div>
  )
}
