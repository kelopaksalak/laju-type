import { useState, useEffect } from 'react'
import Playground from './components/Playground'
import PlaygroundBM from './components/PlaygroundBM'

type Page = 'english' | 'bahasa'

function DeviceWarning() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-400 font-mono flex flex-col items-center justify-center p-8 text-center">
      <div className="text-5xl mb-6">⌨</div>
      <div className="text-sm uppercase tracking-[0.2em] mb-2">laju-type</div>
      <div className="text-xs text-zinc-600 max-w-xs leading-relaxed">
        this typing test is designed for desktop browsers only.<br />
        please open on a laptop or pc with a physical keyboard.
      </div>
    </div>
  )
}

function getPageFromHash(): Page {
  if (window.location.hash === '#/bahasa') return 'bahasa'
  return 'english'
}

export function navigate(path: string) {
  window.location.hash = path
}

export default function App() {
  const [page, setPage] = useState<Page>(getPageFromHash)

  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    function check() {
      setIsDesktop(window.innerWidth >= 1024)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    function onHashChange() {
      setPage(getPageFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (!isDesktop) return <DeviceWarning />

  if (page === 'bahasa') return <PlaygroundBM />

  return <Playground />
}
