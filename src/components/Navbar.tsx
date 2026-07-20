import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { to: '/', label: '홈', end: true },
  { to: '/timeline', label: '일정' },
  { to: '/progress', label: '나의 정진' },
  { to: '/tiers', label: '동참 안내' },
  { to: '/tips', label: '사경 안내' },
  { to: '/share', label: '기념 카드' },
  { to: '/register', label: '동참 신청' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="no-print sticky top-0 z-50 border-b border-gold/20 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold bg-brand text-sm font-bold text-gold shadow-sm">
            達
          </span>
          <div className="leading-tight">
            <div className="font-serif text-sm font-bold text-brand sm:text-base">달마사 천일 다라니</div>
            <div className="hidden text-[11px] text-ink-soft sm:block">디지털 컴패니언 · 2025–2028</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand/10 text-brand'
                    : 'text-ink-muted hover:bg-cream-dark hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-ink lg:hidden"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gold/15 bg-cream px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-brand text-white' : 'text-ink hover:bg-cream-dark'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
