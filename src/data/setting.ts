import { useSyncExternalStore } from 'react'

/** Una elección de quien visita, que la página recuerda. Vale el primer valor hasta que elija otro. */
export function createSetting<T extends string>(key: string, values: readonly [T, ...T[]], apply: (value: T) => void) {
  const listeners = new Set<() => void>()
  let current = values[0]
  try {
    current = values.find((value) => value === localStorage.getItem(key)) ?? current
  } catch {
    // Sin permiso para guardar, la página abre siempre con el primer valor.
  }
  if (typeof document !== 'undefined') apply(current)

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  return {
    use: () => useSyncExternalStore(subscribe, () => current, () => values[0]),
    set(value: T) {
      current = value
      apply(value)
      try {
        localStorage.setItem(key, value)
      } catch {
        // Vale solo para esta visita.
      }
      for (const listener of listeners) listener()
    },
  }
}
