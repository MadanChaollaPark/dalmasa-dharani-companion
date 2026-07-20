import { Link } from 'react-router-dom'
import {
  BookOpen,
  CalendarDays,
  Flame,
  Heart,
  Share2,
  Sparkles,
} from 'lucide-react'
import { Countdown } from '../components/Countdown'
import { ProgressBar } from '../components/ProgressBar'
import {
  formatKoreanDateShort,
  getNextMilestone,
  getProgressPercent,
  MILESTONES,
  milestoneDateTime,
  TEMPLE,
} from '../data/milestones'
import { usePractice } from '../hooks/usePractice'

export function Home() {
  const now = new Date()
  const next = getNextMilestone(now)
  const overall = getProgressPercent(now)
  const { streak, checkedInToday, checkIn, totalDays, booksCompleted } = usePractice()

  const passed = MILESTONES.filter((m) => milestoneDateTime(m) <= now).length

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand via-brand-dark to-ink">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #c4a35a33 0%, transparent 40%), radial-gradient(circle at 80% 80%, #c4a35a22 0%, transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white/5 px-3 py-1 text-xs font-medium text-gold-light">
              <Sparkles size={12} />
              {TEMPLE.fullName} · 천일대정진
            </p>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
              신묘장구대다라니
              <br />
              <span className="text-gold">천일대정진</span> 컴패니언
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-cream/75 sm:text-base">
              33번의 사경 공덕이 독송으로 이어지는 진심과 정성의 기도.
              <br className="hidden sm:block" />
              마음과 경전이 하나 되는 1,000일의 여정을 함께합니다.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-xl">
            <Countdown milestone={next} />
          </div>

          <div className="mx-auto mt-8 max-w-xl">
            <ProgressBar
              value={overall}
              label="천일 여정 진행률"
              variant="dark"
            />
            <p className="mt-2 text-center text-xs text-cream/50">
              입재 {formatKoreanDateShort(MILESTONES[0])} · 회향{' '}
              {formatKoreanDateShort(MILESTONES[MILESTONES.length - 1])} · 이정표 {passed}/
              {MILESTONES.length}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/progress" className="btn-gold">
              <Flame size={16} />
              오늘의 정진
            </Link>
            <Link
              to="/timeline"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <CalendarDays size={16} />
              전체 일정
            </Link>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-ink-muted">
              <Flame size={16} className="text-brand" />
              연속 정진
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-brand">{streak}일</p>
            <p className="mt-1 text-xs text-ink-soft">누적 사경일 {totalDays}일</p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-ink-muted">
              <BookOpen size={16} className="text-brand" />
              완성한 사경집
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-brand">{booksCompleted}권</p>
            <p className="mt-1 text-xs text-ink-soft">로컬에만 저장됩니다</p>
          </div>
          <div className="card flex flex-col justify-between p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-ink-muted">
              <Heart size={16} className="text-brand" />
              오늘 체크인
            </div>
            {checkedInToday ? (
              <p className="mt-2 text-sm font-semibold text-brand">오늘 이미 정진 기록하셨습니다 🙏</p>
            ) : (
              <button type="button" onClick={() => checkIn()} className="btn-primary mt-3 w-full">
                오늘 사경 완료
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="bg-cream-dark/50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="section-title text-center">함께 정진하는 길</h2>
          <p className="section-sub text-center">
            일정 · 기록 · 동참 · 사경 안내를 한곳에서
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                to: '/timeline',
                icon: CalendarDays,
                title: '이정표 타임라인',
                desc: '입재부터 회향까지 100일 단위 봉안·독송 일정을 한눈에 봅니다.',
              },
              {
                to: '/progress',
                icon: Flame,
                title: '나의 정진 기록',
                desc: '사경 일수, 완성 권수, 연속 스트릭을 브라우저에 안전하게 저장합니다.',
              },
              {
                to: '/tiers',
                icon: Heart,
                title: '동참 안내',
                desc: '기도 1만 · 설판 5만+ · 특별법보시 500만 동참 안내입니다.',
              },
              {
                to: '/tips',
                icon: BookOpen,
                title: '사경 안내',
                desc: '사경 방법, 마음가짐, 100일 봉안 때 일어나는 일을 정리했습니다.',
              },
              {
                to: '/share',
                icon: Share2,
                title: '기념 카드',
                desc: '이정표를 담은 공유 카드를 만들어 이미지로 저장하거나 인쇄합니다.',
              },
              {
                to: '/register',
                icon: Sparkles,
                title: '동참 신청 (데모)',
                desc: '데모 신청 양식입니다. 실제 접수는 종무소로 문의해 주세요.',
              },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="card group p-5 transition hover:border-gold/50 hover:shadow-md"
              >
                <item.icon
                  size={22}
                  className="text-brand transition group-hover:scale-110"
                />
                <h3 className="mt-3 font-serif text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / contact strip */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="bg-brand p-8 text-white sm:p-10">
              <p className="font-serif text-xl font-semibold leading-relaxed sm:text-2xl">
                “마음과 경전이 하나 되게 하는
                <br />
                1,000일의 여정”
              </p>
              <p className="mt-4 text-sm text-cream/70">
                매 100일 회향마다 사경집을 독송하고 대웅전 석가모니불 상단에 봉안합니다.
                천일 기도 회향 시 소지합니다.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
              <div>
                <p className="text-sm font-medium text-ink-muted">문의 · 접수</p>
                <a
                  href={TEMPLE.phoneHref}
                  className="mt-1 block font-serif text-2xl font-bold text-brand hover:underline"
                >
                  {TEMPLE.phoneDisplay}
                </a>
                <p className="mt-1 text-sm text-ink-soft">{TEMPLE.hours}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={TEMPLE.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  dalmasa.org/49
                </a>
                <Link to="/register" className="btn-primary">
                  데모 동참 신청
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
