import { useEffect, useState, type ReactNode } from 'react'
import { Sidebar } from '@/components/Sidebar'
import type { JLPTLevel } from '@/types/learning'

interface DashboardLayoutProps {
  activeLevel: JLPTLevel
  children: ReactNode
  onSelectLevel: (level: JLPTLevel) => void
}

export function DashboardLayout({ activeLevel, children, onSelectLevel }: DashboardLayoutProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    if (!isDrawerOpen) {
      return
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isDrawerOpen])

  const handleSelectLevel = (level: JLPTLevel) => {
    onSelectLevel(level)
    setIsDrawerOpen(false)
  }

  return (
    <main className="min-h-screen bg-night-deep text-slate-100 lg:flex">
      <div className="hidden lg:block">
        <Sidebar
          activeLevel={activeLevel}
          className="sticky top-0 h-screen w-80 overflow-y-auto border-r border-slate-800 p-6"
          onSelectLevel={onSelectLevel}
        />
      </div>

      <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 backdrop-blur lg:hidden">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-jp-red">Nihongo Flow</p>
          <p className="mt-1 text-sm font-semibold text-paper-light">{activeLevel} Track</p>
        </div>
        <button
          aria-label="Open level navigation"
          className="grid h-11 w-11 place-items-center rounded-lg border border-slate-700 bg-slate-900 text-paper-light transition hover:border-slate-500"
          onClick={() => setIsDrawerOpen(true)}
          type="button"
        >
          <span className="flex h-4 w-5 flex-col justify-between" aria-hidden="true">
            <span className="h-0.5 rounded-full bg-current" />
            <span className="h-0.5 rounded-full bg-current" />
            <span className="h-0.5 rounded-full bg-current" />
          </span>
        </button>
      </header>

      {isDrawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Level navigation">
          <button
            aria-label="Close level navigation"
            className="absolute inset-0 bg-slate-950/75"
            onClick={() => setIsDrawerOpen(false)}
            type="button"
          />
          <div className="relative h-full w-[min(22rem,calc(100vw-2rem))] shadow-2xl shadow-black/50">
            <Sidebar
              activeLevel={activeLevel}
              className="h-full overflow-y-auto border-r border-slate-800 p-4"
              onSelectLevel={handleSelectLevel}
            />
          </div>
        </div>
      )}

      <section className="flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</section>
    </main>
  )
}