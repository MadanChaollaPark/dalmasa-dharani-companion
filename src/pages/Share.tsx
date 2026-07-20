import { useCallback, useMemo, useRef, useState } from 'react'
import { Download, Printer } from 'lucide-react'
import {
  formatKoreanDate,
  getNextMilestone,
  MILESTONES,
  TEMPLE,
  type Milestone,
} from '../data/milestones'
import { usePractice } from '../hooks/usePractice'

export function Share() {
  const { name, booksCompleted, totalDays, streak, setName } = usePractice()
  const next = getNextMilestone()
  const [selectedId, setSelectedId] = useState(next.id)
  const [displayName, setDisplayName] = useState(name || '')
  const cardRef = useRef<HTMLDivElement>(null)
  const [downloading, setDownloading] = useState(false)

  const milestone: Milestone = useMemo(
    () => MILESTONES.find((m) => m.id === selectedId) ?? next,
    [selectedId, next],
  )

  const handleNameBlur = () => {
    if (displayName.trim()) setName(displayName.trim())
  }

  const downloadImage = useCallback(async () => {
    const el = cardRef.current
    if (!el) return
    setDownloading(true)
    try {
      // Pure canvas rendering for shareable PNG (no external deps)
      const width = 1080
      const height = 1350
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Background
      const grad = ctx.createLinearGradient(0, 0, width, height)
      grad.addColorStop(0, '#8B2635')
      grad.addColorStop(0.55, '#6b1c28')
      grad.addColorStop(1, '#2C2416')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Soft gold orbs
      ctx.fillStyle = 'rgba(196,163,90,0.12)'
      ctx.beginPath()
      ctx.arc(200, 180, 220, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(900, 1100, 280, 0, Math.PI * 2)
      ctx.fill()

      // Border
      ctx.strokeStyle = 'rgba(196,163,90,0.55)'
      ctx.lineWidth = 4
      ctx.strokeRect(48, 48, width - 96, height - 96)
      ctx.strokeStyle = 'rgba(196,163,90,0.25)'
      ctx.lineWidth = 1
      ctx.strokeRect(64, 64, width - 128, height - 128)

      ctx.textAlign = 'center'
      ctx.fillStyle = '#C4A35A'
      ctx.font = '500 28px "Noto Sans KR", sans-serif'
      ctx.fillText(TEMPLE.fullName, width / 2, 160)

      ctx.fillStyle = '#FAF6F1'
      ctx.font = '700 52px "Noto Serif KR", serif'
      ctx.fillText('신묘장구대다라니', width / 2, 240)
      ctx.font = '700 44px "Noto Serif KR", serif'
      ctx.fillStyle = '#C4A35A'
      ctx.fillText('천일대정진', width / 2, 300)

      // Divider
      ctx.strokeStyle = 'rgba(196,163,90,0.4)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(280, 340)
      ctx.lineTo(800, 340)
      ctx.stroke()

      // Milestone badge
      ctx.fillStyle = 'rgba(196,163,90,0.2)'
      roundRect(ctx, 340, 380, 400, 56, 28)
      ctx.fill()
      ctx.fillStyle = '#C4A35A'
      ctx.font = '600 26px "Noto Sans KR", sans-serif'
      ctx.fillText(
        milestone.isFinal ? '천일 회향' : milestone.isOpening ? '입재' : `이정표 · ${milestone.label}`,
        width / 2,
        418,
      )

      ctx.fillStyle = '#FFFFFF'
      ctx.font = '700 96px "Noto Serif KR", serif'
      ctx.fillText(milestone.label, width / 2, 560)

      ctx.fillStyle = 'rgba(250,246,241,0.85)'
      ctx.font = '400 32px "Noto Sans KR", sans-serif'
      ctx.fillText(formatKoreanDate(milestone) + ' 오후 2시', width / 2, 630)

      if (milestone.day && milestone.day > 0) {
        ctx.fillStyle = '#C4A35A'
        ctx.font = '600 28px "Noto Sans KR", sans-serif'
        ctx.fillText(`Day ${milestone.day} / 1000`, width / 2, 690)
      }

      // Personal stats box
      ctx.fillStyle = 'rgba(0,0,0,0.25)'
      roundRect(ctx, 160, 760, 760, 220, 24)
      ctx.fill()

      const person = displayName.trim() || name || '동참자'
      ctx.fillStyle = '#FAF6F1'
      ctx.font = '600 36px "Noto Serif KR", serif'
      ctx.fillText(person, width / 2, 830)

      ctx.font = '400 26px "Noto Sans KR", sans-serif'
      ctx.fillStyle = 'rgba(250,246,241,0.75)'
      ctx.fillText(
        `사경 ${totalDays}일 · 연속 ${streak}일 · 사경집 ${booksCompleted}권`,
        width / 2,
        890,
      )

      ctx.fillStyle = '#C4A35A'
      ctx.font = '400 24px "Noto Serif KR", serif'
      ctx.fillText('마음과 경전이 하나 되는 천일의 여정', width / 2, 950)

      ctx.fillStyle = 'rgba(250,246,241,0.45)'
      ctx.font = '400 22px "Noto Sans KR", sans-serif'
      ctx.fillText(TEMPLE.period, width / 2, 1120)
      ctx.fillText('dalmasa.org/49 · 종무소 02-813-7425', width / 2, 1165)

      const url = canvas.toDataURL('image/png')
      const a = document.createElement('a')
      a.href = url
      a.download = `dalmasa-${milestone.id}-card.png`
      a.click()
    } finally {
      setDownloading(false)
    }
  }, [milestone, displayName, name, totalDays, streak, booksCompleted])

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="no-print text-center">
        <p className="text-sm font-medium text-brand">공유 · 기념</p>
        <h1 className="section-title mt-1">이정표 기념 카드</h1>
        <p className="section-sub">
          이정표를 골라 카드를 만들고, 이미지로 저장하거나 인쇄하세요.
        </p>
      </header>

      <div className="no-print mt-8 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-field" htmlFor="ms">
            이정표 선택
          </label>
          <select
            id="ms"
            className="input-field"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {MILESTONES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label} · {formatKoreanDate(m)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label-field" htmlFor="card-name">
            표시 이름
          </label>
          <input
            id="card-name"
            className="input-field"
            placeholder="이름을 입력하세요"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            onBlur={handleNameBlur}
          />
        </div>
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className="btn-primary"
          onClick={downloadImage}
          disabled={downloading}
        >
          <Download size={16} />
          {downloading ? '생성 중…' : 'PNG 이미지 저장'}
        </button>
        <button type="button" className="btn-secondary" onClick={handlePrint}>
          <Printer size={16} />
          인쇄
        </button>
      </div>

      {/* Preview card */}
      <div className="mt-8 flex justify-center">
        <div
          ref={cardRef}
          className="w-full max-w-md overflow-hidden rounded-3xl shadow-xl print:max-w-none print:rounded-none print:shadow-none"
          style={{
            background: 'linear-gradient(145deg, #8B2635 0%, #6b1c28 55%, #2C2416 100%)',
          }}
        >
          <div className="relative px-8 py-10 text-center text-cream sm:px-10 sm:py-12">
            <div
              className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/40 sm:inset-4"
              aria-hidden
            />
            <p className="relative text-sm font-medium tracking-wide text-gold">{TEMPLE.fullName}</p>
            <h2 className="relative mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
              신묘장구대다라니
            </h2>
            <p className="relative mt-1 font-serif text-xl font-bold text-gold sm:text-2xl">
              천일대정진
            </p>

            <div className="relative mx-auto mt-6 inline-block rounded-full bg-gold/20 px-4 py-1 text-xs font-semibold text-gold">
              {milestone.isFinal
                ? '천일 회향'
                : milestone.isOpening
                  ? '입재'
                  : `이정표 · ${milestone.label}`}
            </div>

            <p className="relative mt-5 font-serif text-5xl font-bold text-white">
              {milestone.label}
            </p>
            <p className="relative mt-3 text-sm text-cream/80">
              {formatKoreanDate(milestone)} 오후 2시
            </p>
            {milestone.day != null && milestone.day > 0 && (
              <p className="relative mt-1 text-sm font-semibold text-gold">
                Day {milestone.day} / 1000
              </p>
            )}

            <div className="relative mx-auto mt-8 max-w-xs rounded-2xl bg-black/25 px-5 py-5">
              <p className="font-serif text-lg font-bold text-white">
                {displayName.trim() || name || '동참자'}
              </p>
              <p className="mt-2 text-sm text-cream/70">
                사경 {totalDays}일 · 연속 {streak}일 · 사경집 {booksCompleted}권
              </p>
              <p className="mt-3 font-serif text-sm text-gold">
                마음과 경전이 하나 되는 천일의 여정
              </p>
            </div>

            <p className="relative mt-8 text-xs text-cream/50">{TEMPLE.period}</p>
            <p className="relative mt-1 text-xs text-cream/40">
              dalmasa.org/49 · 종무소 {TEMPLE.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}
