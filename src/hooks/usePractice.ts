import { useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'

export interface PracticeState {
  /** User display name for share cards */
  name: string
  /** Total books (사경집) completed */
  booksCompleted: number
  /** ISO dates (YYYY-MM-DD) when user practiced / checked in */
  practiceDates: string[]
  /** Optional notes keyed by date */
  notes: Record<string, string>
}

const DEFAULT: PracticeState = {
  name: '',
  booksCompleted: 0,
  practiceDates: [],
  notes: {},
}

function todayISO(d = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function addDaysISO(iso: string, delta: number): string {
  const d = parseISO(iso)
  d.setDate(d.getDate() + delta)
  return todayISO(d)
}

export function usePractice() {
  const [state, setState, reset] = useLocalStorage<PracticeState>(
    'dalmasa-dharani-practice',
    DEFAULT,
  )

  const checkedInToday = useMemo(
    () => state.practiceDates.includes(todayISO()),
    [state.practiceDates],
  )

  const totalDays = state.practiceDates.length

  const streak = useMemo(() => {
    if (state.practiceDates.length === 0) return 0
    const set = new Set(state.practiceDates)
    let cursor = todayISO()
    // If not today, start from yesterday (streak still alive if checked yesterday)
    if (!set.has(cursor)) {
      cursor = addDaysISO(cursor, -1)
      if (!set.has(cursor)) return 0
    }
    let count = 0
    while (set.has(cursor)) {
      count += 1
      cursor = addDaysISO(cursor, -1)
    }
    return count
  }, [state.practiceDates])

  const setName = useCallback(
    (name: string) => setState((s) => ({ ...s, name })),
    [setState],
  )

  const setBooksCompleted = useCallback(
    (n: number) =>
      setState((s) => ({
        ...s,
        booksCompleted: Math.max(0, Math.floor(n)),
      })),
    [setState],
  )

  const addBook = useCallback(
    (delta = 1) =>
      setState((s) => ({
        ...s,
        booksCompleted: Math.max(0, s.booksCompleted + delta),
      })),
    [setState],
  )

  const checkIn = useCallback(
    (date?: string) => {
      const iso = date ?? todayISO()
      setState((s) => {
        if (s.practiceDates.includes(iso)) return s
        const practiceDates = [...s.practiceDates, iso].sort()
        return { ...s, practiceDates }
      })
    },
    [setState],
  )

  const undoCheckIn = useCallback(
    (date?: string) => {
      const iso = date ?? todayISO()
      setState((s) => ({
        ...s,
        practiceDates: s.practiceDates.filter((d) => d !== iso),
      }))
    },
    [setState],
  )

  const toggleDate = useCallback(
    (iso: string) => {
      setState((s) => {
        if (s.practiceDates.includes(iso)) {
          return {
            ...s,
            practiceDates: s.practiceDates.filter((d) => d !== iso),
          }
        }
        return {
          ...s,
          practiceDates: [...s.practiceDates, iso].sort(),
        }
      })
    },
    [setState],
  )

  return {
    state,
    setState,
    reset,
    name: state.name,
    setName,
    booksCompleted: state.booksCompleted,
    setBooksCompleted,
    addBook,
    practiceDates: state.practiceDates,
    checkedInToday,
    checkIn,
    undoCheckIn,
    toggleDate,
    totalDays,
    streak,
    todayISO: todayISO(),
  }
}
