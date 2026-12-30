import React, { FormEvent, useState } from 'react'
import { Lock } from 'lucide-react'

interface RepublicUnlockCardProps {
  onUnlock: (password: string) => boolean
  compact?: boolean
}

export const RepublicUnlockCard: React.FC<RepublicUnlockCardProps> = ({
  onUnlock,
  compact = false,
}) => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const ok = onUnlock(password)
    if (!ok) {
      setError(true)
      return
    }
    setError(false)
    setPassword('')
  }

  return (
    <div
      className={`rounded-2xl border border-amber-300/80 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0">
          <Lock className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Plato · The Republic
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Level 2 papers are locked. Enter the password to reveal all Republic books.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
            <input
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (error) setError(false)
              }}
              placeholder="Password"
              autoComplete="off"
              className="min-w-[8rem] flex-1 rounded-xl border border-slate-300 dark:border-neutral-700 bg-white dark:bg-black px-3 py-2 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-slate-900 dark:bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:hover:bg-amber-500 transition-colors"
            >
              Unlock
            </button>
          </form>
          {error ? (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">Wrong password.</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
