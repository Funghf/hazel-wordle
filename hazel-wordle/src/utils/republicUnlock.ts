import { useCallback, useEffect, useState } from 'react'
import type { Discovery } from '../types'

export const REPUBLIC_UNLOCK_PASSWORD = '202612'
export const REPUBLIC_UNLOCK_EVENT = 'hazel-republic-unlock'

const STORAGE_KEY = 'hazel_wordle_republic_unlocked'

export function isRepublicPaperId(id: string | undefined | null): boolean {
  return !!id && id.startsWith('paper-republic')
}

export function isRepublicDiscovery(discovery: Pick<Discovery, 'id' | 'paperId' | 'levelNumber'>): boolean {
  return isRepublicPaperId(discovery.paperId || discovery.id) || discovery.levelNumber === 2
}

export function isRepublicUnlocked(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function unlockRepublic(): void {
  try {
    localStorage.setItem(STORAGE_KEY, 'true')
  } catch (error) {
    console.error('Failed to save Republic unlock', error)
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(REPUBLIC_UNLOCK_EVENT))
  }
}

export function tryUnlockRepublic(password: string): boolean {
  if (password.trim() !== REPUBLIC_UNLOCK_PASSWORD) return false
  unlockRepublic()
  return true
}

export function useRepublicUnlocked(): [boolean, (password: string) => boolean] {
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    setUnlocked(isRepublicUnlocked())
    const sync = () => setUnlocked(isRepublicUnlocked())
    window.addEventListener(REPUBLIC_UNLOCK_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(REPUBLIC_UNLOCK_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const tryUnlock = useCallback((password: string) => {
    const ok = tryUnlockRepublic(password)
    if (ok) setUnlocked(true)
    return ok
  }, [])

  return [unlocked, tryUnlock]
}
