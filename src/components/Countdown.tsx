import { useEffect, useState } from 'react'
import {
  type Milestone,
  formatKoreanDate,
  getNextMilestone,
  milestoneDateTime,
  MILESTONES,
} from '../data/milestones'

interface Parts {
  days: number
  hours: number
  minutes: number
  seconds: number
  past: boolean
}

function compute(target: Date, now: Date): Parts {
  const diff = target.getTime() - now.getTime()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true }
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds, past: false }
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-[4.25rem] flex-col items-center rounded-2xl bg-white/10 px-3 py-3 backdrop-blur sm:min-w-[5rem] sm:px-4">
      <span className="font-serif text-3xl font-bold tabular-nums text-white sm:text-4xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1 text-xs font-medium text-gold-light sm:text-sm">{label}</span>
    </div>
  )
}

export function Countdown({ milestone }: { milestone?: Milestone }) {
  const targetMilestone = milestone ?? getNextMilestone()
  const target = milestoneDateTime(targetMilestone)
  const finalMs = milestoneDateTime(MILESTONES[MILESTONES.length - 1])
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const next = compute(target, now)
  const toFinal = compute(finalMs, now)

  return (
    <div className="w-full">
      <div className="mb-4 text-center">
        <p className="text-sm font-medium tracking-wide text-gold-light">다음 이정표</p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
          {targetMilestone.label}
          {targetMilestone.isFinal ? ' · 천일 회향' : ''}
        </h2>
        <p className="mt-1 text-sm text-cream/70">
          {formatKoreanDate(targetMilestone)} 오후 2시
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Unit value={next.days} label="일" />
        <Unit value={next.hours} label="시간" />
        <Unit value={next.minutes} label="분" />
        <Unit value={next.seconds} label="초" />
      </div>

      {!targetMilestone.isFinal && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center">
          <p className="text-xs font-medium text-gold/90">최종 회향 · 2028년 3월 23일(목)</p>
          <p className="mt-1 font-serif text-lg font-semibold text-white">
            {toFinal.past ? '회향 완료' : `${toFinal.days.toLocaleString('ko-KR')}일 남음`}
          </p>
        </div>
      )}
    </div>
  )
}
