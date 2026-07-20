import { useMemo, useState } from 'react'
import {
  BookOpen,
  CalendarCheck,
  Flame,
  Minus,
  Plus,
  RotateCcw,
  User,
} from 'lucide-react'
import { ProgressBar } from '../components/ProgressBar'
import { usePractice } from '../hooks/usePractice'

function buildMonthGrid(year: number, month: number) {
  // month 0-indexed
  const first = new Date(year, month, 1)
  const startPad = first.getDay() // 0 Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (string | null)[] = []
  for (let i = 0; i < startPad; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    cells.push(iso)
  }
  return cells
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function Progress() {
  const {
    name,
    setName,
    booksCompleted,
    setBooksCompleted,
    addBook,
    practiceDates,
    checkedInToday,
    checkIn,
    undoCheckIn,
    toggleDate,
    totalDays,
    streak,
    todayISO,
    reset,
  } = usePractice()

  const now = new Date()
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() })
  const cells = useMemo(() => buildMonthGrid(view.y, view.m), [view])
  const dateSet = useMemo(() => new Set(practiceDates), [practiceDates])

  const monthLabel = `${view.y}년 ${view.m + 1}월`

  // rough target: 1 book ~ many days; show soft goal of 33 books mentioned by temple
  const bookGoal = 33
  const bookPct = Math.min(100, (booksCompleted / bookGoal) * 100)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="text-center">
        <p className="text-sm font-medium text-brand">개인 정진</p>
        <h1 className="section-title mt-1">나의 정진 기록</h1>
        <p className="section-sub">
          사경 일수와 완성한 사경집을 기록합니다. 데이터는 이 기기의 브라우저에만 저장됩니다.
        </p>
      </header>

      {/* Name */}
      <div className="card mt-8 p-5">
        <label className="label-field" htmlFor="name">
          <User size={14} className="mr-1 inline" />
          이름 (기념 카드용)
        </label>
        <input
          id="name"
          className="input-field max-w-md"
          placeholder="예: 김불자"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Stats */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="card p-5 text-center">
          <Flame className="mx-auto text-brand" size={22} />
          <p className="mt-2 font-serif text-3xl font-bold text-brand">{streak}</p>
          <p className="text-sm text-ink-muted">연속 정진 (일)</p>
        </div>
        <div className="card p-5 text-center">
          <CalendarCheck className="mx-auto text-brand" size={22} />
          <p className="mt-2 font-serif text-3xl font-bold text-brand">{totalDays}</p>
          <p className="text-sm text-ink-muted">누적 사경일</p>
        </div>
        <div className="card p-5 text-center">
          <BookOpen className="mx-auto text-brand" size={22} />
          <p className="mt-2 font-serif text-3xl font-bold text-brand">{booksCompleted}</p>
          <p className="text-sm text-ink-muted">완성한 사경집 (권)</p>
        </div>
      </div>

      {/* Daily check-in */}
      <div className="card mt-4 p-5 sm:p-6">
        <h2 className="font-serif text-lg font-bold text-ink">오늘의 체크인</h2>
        <p className="mt-1 text-sm text-ink-muted">
          사경을 마치셨다면 기록해 주세요. 연속 스트릭이 쌓입니다.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {checkedInToday ? (
            <>
              <span className="inline-flex items-center rounded-xl bg-brand/10 px-4 py-2.5 text-sm font-semibold text-brand">
                오늘 정진 완료 · {todayISO}
              </span>
              <button type="button" className="btn-secondary" onClick={() => undoCheckIn()}>
                취소
              </button>
            </>
          ) : (
            <button type="button" className="btn-primary" onClick={() => checkIn()}>
              <Flame size={16} />
              오늘 사경 완료하기
            </button>
          )}
        </div>
      </div>

      {/* Books */}
      <div className="card mt-4 p-5 sm:p-6">
        <h2 className="font-serif text-lg font-bold text-ink">사경집 완성 권수</h2>
        <p className="mt-1 text-sm text-ink-muted">
          한 권을 마치실 때마다 더하세요. (참고: 사찰 안내의 33번 사경 공덕)
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn-secondary !px-3"
            aria-label="한 권 감소"
            onClick={() => addBook(-1)}
          >
            <Minus size={16} />
          </button>
          <input
            type="number"
            min={0}
            className="input-field w-24 text-center font-serif text-xl font-bold"
            value={booksCompleted}
            onChange={(e) => setBooksCompleted(Number(e.target.value) || 0)}
          />
          <button
            type="button"
            className="btn-primary !px-3"
            aria-label="한 권 증가"
            onClick={() => addBook(1)}
          >
            <Plus size={16} />
          </button>
          <span className="text-sm text-ink-soft">권</span>
        </div>
        <ProgressBar
          className="mt-4"
          value={bookPct}
          label={`목표 ${bookGoal}권 대비`}
        />
      </div>

      {/* Calendar */}
      <div className="card mt-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-lg font-bold text-ink">사경 달력</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-secondary !px-3 !py-1.5 text-xs"
              onClick={() =>
                setView((v) => {
                  const m = v.m - 1
                  return m < 0 ? { y: v.y - 1, m: 11 } : { y: v.y, m }
                })
              }
            >
              이전
            </button>
            <span className="min-w-[7rem] text-center text-sm font-semibold">{monthLabel}</span>
            <button
              type="button"
              className="btn-secondary !px-3 !py-1.5 text-xs"
              onClick={() =>
                setView((v) => {
                  const m = v.m + 1
                  return m > 11 ? { y: v.y + 1, m: 0 } : { y: v.y, m }
                })
              }
            >
              다음
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium text-ink-soft">
          {WEEKDAYS.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((iso, i) => {
            if (!iso) return <div key={`e-${i}`} />
            const day = Number(iso.slice(-2))
            const done = dateSet.has(iso)
            const isToday = iso === todayISO
            return (
              <button
                key={iso}
                type="button"
                title={done ? `${iso} 정진 취소` : `${iso} 정진 기록`}
                onClick={() => toggleDate(iso)}
                className={`aspect-square rounded-lg text-sm font-medium transition ${
                  done
                    ? 'bg-brand text-white shadow-sm'
                    : isToday
                      ? 'border-2 border-gold bg-gold/10 text-ink'
                      : 'bg-cream hover:bg-cream-dark text-ink-muted'
                }`}
              >
                {day}
              </button>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-ink-soft">날짜를 탭하면 정진 여부를 토글할 수 있습니다.</p>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-sm text-ink-soft transition hover:text-brand"
          onClick={() => {
            if (window.confirm('모든 정진 기록을 초기화할까요? 이 작업은 되돌릴 수 없습니다.')) {
              reset()
            }
          }}
        >
          <RotateCcw size={14} />
          기록 전체 초기화
        </button>
      </div>
    </div>
  )
}
