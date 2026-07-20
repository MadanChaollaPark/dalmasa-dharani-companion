import { Link } from 'react-router-dom'
import { Check, Heart, Phone, Sparkles, Star } from 'lucide-react'
import { TEMPLE, TIERS } from '../data/milestones'

const ICONS = [Heart, Star, Sparkles] as const

export function Tiers() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="text-center">
        <p className="text-sm font-medium text-brand">동참 안내</p>
        <h1 className="section-title mt-1">기도 동참 · 설판 · 특별법보시</h1>
        <p className="section-sub max-w-2xl mx-auto">
          달마사에서 발행한 신묘장구대다라니 사경집을 지참한 누구나 동참할 수 있습니다.
          실제 접수는 종무소로 문의해 주세요.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {TIERS.map((tier, i) => {
          const Icon = ICONS[i] ?? Heart
          return (
            <article
              key={tier.id}
              className={`card relative flex flex-col p-6 sm:p-7 ${
                tier.highlight
                  ? 'border-gold ring-2 ring-gold/40 shadow-md lg:-translate-y-1'
                  : ''
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-ink">
                  추천
                </span>
              )}
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon size={22} />
              </div>
              <h2 className="mt-4 font-serif text-xl font-bold text-ink">{tier.name}</h2>
              <p className="mt-2 font-serif text-3xl font-bold text-brand">{tier.amount}</p>
              <p className="text-sm text-ink-soft">{tier.amountNote}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                {tier.description}
              </p>
              <ul className="mt-5 space-y-2">
                {tier.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-ink">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold-dark" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>

      <div className="card mt-10 overflow-hidden">
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-gold/15 p-6 sm:border-b-0 sm:border-r sm:p-8">
            <h3 className="font-serif text-lg font-bold text-ink">동참 방법</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>· 달마사 발행 신묘장구대다라니 사경집 지참</li>
              <li>· 매 100일 회향 때 사경집 독송 후 대웅전 석가모니불 상단 봉안</li>
              <li>· 1,000일 기도 회향 시 소지</li>
              <li>· 사경집·사경펜은 원하시는 수량만큼 추가 구매 가능</li>
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
            <div>
              <p className="text-sm font-medium text-ink-muted">종무소 접수 문의</p>
              <a
                href={TEMPLE.phoneHref}
                className="mt-1 inline-flex items-center gap-2 font-serif text-2xl font-bold text-brand hover:underline"
              >
                <Phone size={22} />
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
                공식 안내 보기
              </a>
              <Link to="/register" className="btn-primary">
                데모 신청서 작성
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
