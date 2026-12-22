import { useCallback, useEffect, useState, type Dispatch, type SetStateAction } from 'react'

function read<T>(key: string, initialValue: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? initialValue : (JSON.parse(raw) as T)
  } catch {
    return initialValue
  }
}

/** useState that persists its value as JSON in localStorage under `key`. */
export function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => read(key, initialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage unavailable or full: keep the in-memory value
    }
  }, [key, value])

  // Keep multiple tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.storageArea === window.localStorage && e.key === key) {
        try {
          if (e.newValue !== null) setValue(JSON.parse(e.newValue) as T)
        } catch {
          // ignore malformed values
        }
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key])

  const set: Dispatch<SetStateAction<T>> = useCallback((next) => setValue(next), [])
  return [value, set]
}
