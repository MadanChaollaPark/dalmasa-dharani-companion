import { ExternalLink, MapPin, Phone } from 'lucide-react'
import { TEMPLE } from '../data/milestones'

export function Footer() {
  return (
    <footer className="no-print border-t border-gold/20 bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <div className="font-serif text-lg font-bold text-gold">{TEMPLE.fullName}</div>
          <p className="mt-2 text-sm text-cream/70">
            {TEMPLE.practiceName}
            <br />
            {TEMPLE.period}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <a
            href={TEMPLE.phoneHref}
            className="flex items-center gap-2 text-cream/90 transition hover:text-gold"
          >
            <Phone size={16} className="text-gold" />
            종무소 {TEMPLE.phoneDisplay}
          </a>
          <p className="flex items-start gap-2 text-cream/70">
            <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
            {TEMPLE.address}
          </p>
          <p className="pl-6 text-cream/50">{TEMPLE.hours}</p>
        </div>

        <div className="space-y-2 text-sm">
          <a
            href={TEMPLE.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-cream/90 transition hover:text-gold"
          >
            공식 안내 페이지
            <ExternalLink size={14} />
          </a>
          <p className="text-cream/50">
            본 앱은 개인 정진 기록용 디지털 컴패니언이며, 공식 접수는 종무소로 문의해 주세요.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-cream/40">
        달마사 천일 다라니 컴패니언 · 비공식 동참 도우미
      </div>
    </footer>
  )
}
