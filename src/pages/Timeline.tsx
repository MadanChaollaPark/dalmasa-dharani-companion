import {
  formatKoreanDate,
  getNextMilestone,
  MILESTONES,
  milestoneDateTime,
  type Milestone,
} from '../data/milestones'
import { CheckCircle2, Circle, Sparkles } from 'lucide-react'

function statusOf(m: Milestone, now: Date, nextId: string) {
  const t = milestoneDateTime(m)
  if (t <= now) return 'past' as const
  if (m.id === nextId) return 'next' as const
  return 'future' as const
}

export function Timeline() {
  const now = new Date()
  const next = getNextMilestone(now)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="text-center">
        <p className="text-sm font-medium text-brand">천일대정진 일정</p>
        <h1 className="section-title mt-1">이정표 타임라인</h1>
        <p className="section-sub">
          입재부터 회향까지, 100일마다 독송·봉안 의식이 이어집니다.
          <br />
          모든 일정은 오후 2시 봉행입니다.
        </p>
      </header>

      <ol className="relative mt-12 space-y-0">
        {/* vertical line */}
        <div
          className="absolute left-[1.15rem] top-2 bottom-2 w-0.5 bg-gradient-to-b from-brand via-gold to-brand/30 sm:left-[1.4rem]"
          aria-hidden
        />

        {MILESTONES.map((m) => {
          const status = statusOf(m, now, next.id)
          return (
            <li key={m.id} className="relative flex gap-4 pb-8 last:pb-0 sm:gap-6">
              <div className="relative z-10 flex shrink-0 items-start pt-1">
                {status === 'past' ? (
                  <CheckCircle2 className="h-9 w-9 text-brand sm:h-10 sm:w-10" strokeWidth={1.75} />
                ) : status === 'next' ? (
                  <span className="relative flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" />
                    <Sparkles className="relative h-9 w-9 text-gold sm:h-10 sm:w-10" strokeWidth={1.75} />
                  </span>
                ) : (
                  <Circle className="h-9 w-9 text-gold/50 sm:h-10 sm:w-10" strokeWidth={1.5} />
                )}
              </div>

              <div
                className={`card flex-1 p-4 sm:p-5 ${
                  status === 'next'
                    ? 'border-gold bg-gradient-to-br from-white to-gold/10 shadow-md ring-2 ring-gold/30'
                    : status === 'past'
                      ? 'opacity-80'
                      : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-serif text-xl font-bold text-ink">
                        {m.label}
                        {m.isOpening && (
                          <span className="ml-2 text-sm font-medium text-brand">입재식</span>
                        )}
                        {m.isFinal && (
                          <span className="ml-2 text-sm font-medium text-brand">천일 회향</span>
                        )}
                      </h2>
                      {status === 'next' && (
                        <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-ink">
                          다음 이정표
                        </span>
                      )}
                      {status === 'past' && (
                        <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">
                          완료
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">
                      {formatKoreanDate(m)} · 오후 2시
                    </p>
                  </div>
                  {m.day != null && m.day > 0 && (
                    <span className="rounded-xl bg-cream px-3 py-1 font-serif text-sm font-bold text-brand">
                      Day {m.day}
                    </span>
                  )}
                </div>
                {status === 'next' && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {m.isFinal
                      ? '천일 기도 회향일입니다. 봉안된 사경집을 소지하며 여정을 마무리합니다.'
                      : '매 100일 회향 때 사경집을 독송하고 대웅전 석가모니불 상단에 봉안합니다.'}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <p className="mt-10 text-center text-xs text-ink-soft">
        일정 출처: 달마사 공식 안내 (dalmasa.org/49)
      </p>
    </div>
  )
}
