interface ProgressBarProps {
  value: number
  label?: string
  showPercent?: boolean
  className?: string
  /** Dark hero backgrounds */
  variant?: 'light' | 'dark'
}

export function ProgressBar({
  value,
  label,
  showPercent = true,
  className = '',
  variant = 'light',
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, value))
  const labelCls =
    variant === 'dark' ? 'font-medium text-cream/80' : 'font-medium text-ink-muted'
  const pctCls =
    variant === 'dark'
      ? 'tabular-nums font-semibold text-gold-light'
      : 'tabular-nums font-semibold text-brand'
  const trackCls =
    variant === 'dark' ? 'h-3 overflow-hidden rounded-full bg-white/15' : 'h-3 overflow-hidden rounded-full bg-cream-dark'

  return (
    <div className={className}>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && <span className={labelCls}>{label}</span>}
          {showPercent && <span className={pctCls}>{pct.toFixed(1)}%</span>}
        </div>
      )}
      <div
        className={trackCls}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand to-gold transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            ...(variant === 'dark'
              ? { background: 'linear-gradient(to right, #c4a35a, #d4b86e)' }
              : {}),
          }}
        />
      </div>
    </div>
  )
}
