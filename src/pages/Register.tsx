import { useState, type FormEvent } from 'react'
import { CheckCircle2, Info, Phone } from 'lucide-react'
import { TEMPLE, TIERS } from '../data/milestones'

interface FormState {
  name: string
  phone: string
  email: string
  tier: string
  familyNames: string
  books: string
  message: string
  agree: boolean
}

const EMPTY: FormState = {
  name: '',
  phone: '',
  email: '',
  tier: 'gido',
  familyNames: '',
  books: '1',
  message: '',
  agree: false,
}

export function Register() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value =
        e.target.type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : e.target.value
      setForm((f) => ({ ...f, [key]: value }))
      setErrors((err) => ({ ...err, [key]: undefined }))
    }

  const validate = (): boolean => {
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = '성함을 입력해 주세요.'
    if (!form.phone.trim()) next.phone = '연락처를 입력해 주세요.'
    else if (!/^[0-9\-+\s]{8,}$/.test(form.phone.trim()))
      next.phone = '올바른 연락처 형식이 아닙니다.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = '이메일 형식을 확인해 주세요.'
    if (!form.tier) next.tier = '동참 유형을 선택해 주세요.'
    if (!form.agree) next.agree = '데모 안내에 동의해 주세요.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    // Demo only — persist last submission locally for UX
    try {
      localStorage.setItem(
        'dalmasa-dharani-demo-registration',
        JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
      )
    } catch {
      /* ignore */
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <CheckCircle2 className="mx-auto text-brand" size={48} />
        <h1 className="mt-4 font-serif text-2xl font-bold text-ink">데모 신청이 접수되었습니다</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          이 양식은 <strong>데모</strong>입니다. 실제 사찰 접수 시스템으로 전송되지 않습니다.
          <br />
          정식 동참 신청은 종무소로 연락해 주세요.
        </p>
        <a
          href={TEMPLE.phoneHref}
          className="btn-primary mt-6 inline-flex"
        >
          <Phone size={16} />
          종무소 {TEMPLE.phoneDisplay}
        </a>
        <button
          type="button"
          className="btn-secondary mt-3 block w-full sm:inline-flex sm:w-auto sm:ml-3"
          onClick={() => {
            setForm(EMPTY)
            setSubmitted(false)
          }}
        >
          다시 작성
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="text-center">
        <p className="text-sm font-medium text-brand">데모</p>
        <h1 className="section-title mt-1">동참 신청</h1>
        <p className="section-sub">
          아래 양식은 시연용입니다. 실제 접수는 이루어지지 않으니 종무소로 문의해 주세요.
        </p>
      </header>

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-brand/20 bg-brand/5 p-4 text-sm text-ink-muted">
        <Info size={18} className="mt-0.5 shrink-0 text-brand" />
        <p>
          정식 문의: 종무소{' '}
          <a href={TEMPLE.phoneHref} className="font-semibold text-brand hover:underline">
            {TEMPLE.phoneDisplay}
          </a>{' '}
          ({TEMPLE.hours}) ·{' '}
          <a
            href={TEMPLE.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand hover:underline"
          >
            dalmasa.org/49
          </a>
        </p>
      </div>

      <form onSubmit={onSubmit} className="card mt-6 space-y-5 p-5 sm:p-7" noValidate>
        <div>
          <label className="label-field" htmlFor="reg-name">
            성함 *
          </label>
          <input
            id="reg-name"
            className="input-field"
            value={form.name}
            onChange={set('name')}
            autoComplete="name"
          />
          {errors.name && <p className="mt-1 text-xs text-brand">{errors.name}</p>}
        </div>

        <div>
          <label className="label-field" htmlFor="reg-phone">
            연락처 *
          </label>
          <input
            id="reg-phone"
            className="input-field"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={set('phone')}
            autoComplete="tel"
          />
          {errors.phone && <p className="mt-1 text-xs text-brand">{errors.phone}</p>}
        </div>

        <div>
          <label className="label-field" htmlFor="reg-email">
            이메일 (선택)
          </label>
          <input
            id="reg-email"
            type="email"
            className="input-field"
            value={form.email}
            onChange={set('email')}
            autoComplete="email"
          />
          {errors.email && <p className="mt-1 text-xs text-brand">{errors.email}</p>}
        </div>

        <div>
          <label className="label-field" htmlFor="reg-tier">
            동참 유형 *
          </label>
          <select
            id="reg-tier"
            className="input-field"
            value={form.tier}
            onChange={set('tier')}
          >
            {TIERS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.amount})
              </option>
            ))}
          </select>
        </div>

        {form.tier === 'special' && (
          <div>
            <label className="label-field" htmlFor="reg-family">
              사경집 후면 성함 (최대 2인)
            </label>
            <input
              id="reg-family"
              className="input-field"
              placeholder="예: 김OO, 이OO"
              value={form.familyNames}
              onChange={set('familyNames')}
            />
          </div>
        )}

        <div>
          <label className="label-field" htmlFor="reg-books">
            사경집 수량
          </label>
          <input
            id="reg-books"
            type="number"
            min={1}
            className="input-field"
            value={form.books}
            onChange={set('books')}
          />
        </div>

        <div>
          <label className="label-field" htmlFor="reg-msg">
            발원 · 남기고 싶은 말씀
          </label>
          <textarea
            id="reg-msg"
            className="input-field min-h-[100px] resize-y"
            value={form.message}
            onChange={set('message')}
          />
        </div>

        <label className="flex items-start gap-2 text-sm text-ink-muted">
          <input
            type="checkbox"
            className="mt-1 rounded border-gold/40 text-brand focus:ring-brand"
            checked={form.agree}
            onChange={set('agree')}
          />
          <span>
            이 양식이 데모이며 실제 사찰로 전송되지 않음을 이해했습니다. 정식 동참은 종무소에
            문의하겠습니다. *
          </span>
        </label>
        {errors.agree && <p className="text-xs text-brand">{errors.agree}</p>}

        <button type="submit" className="btn-primary w-full">
          데모 신청 제출
        </button>
      </form>
    </div>
  )
}
