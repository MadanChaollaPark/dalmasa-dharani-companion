export interface Milestone {
  id: string
  label: string
  day: number | null
  date: string // ISO date YYYY-MM-DD
  time: string // HH:mm
  weekday: string
  isFinal?: boolean
  isOpening?: boolean
}

/** 달마사 신묘장구대다라니 천일대정진 일정 (dalmasa.org/49) */
export const MILESTONES: Milestone[] = [
  {
    id: 'ibjae',
    label: '입재',
    day: 0,
    date: '2025-06-28',
    time: '14:00',
    weekday: '토',
    isOpening: true,
  },
  {
    id: 'd100',
    label: '100일',
    day: 100,
    date: '2025-10-02',
    time: '14:00',
    weekday: '목',
  },
  {
    id: 'd200',
    label: '200일',
    day: 200,
    date: '2026-01-13',
    time: '14:00',
    weekday: '화',
  },
  {
    id: 'd300',
    label: '300일',
    day: 300,
    date: '2026-04-23',
    time: '14:00',
    weekday: '목',
  },
  {
    id: 'd400',
    label: '400일',
    day: 400,
    date: '2026-08-01',
    time: '14:00',
    weekday: '토',
  },
  {
    id: 'd500',
    label: '500일',
    day: 500,
    date: '2026-11-09',
    time: '14:00',
    weekday: '월',
  },
  {
    id: 'd600',
    label: '600일',
    day: 600,
    date: '2027-02-17',
    time: '14:00',
    weekday: '수',
  },
  {
    id: 'd700',
    label: '700일',
    day: 700,
    date: '2027-05-28',
    time: '14:00',
    weekday: '금',
  },
  {
    id: 'd800',
    label: '800일',
    day: 800,
    date: '2027-09-05',
    time: '14:00',
    weekday: '일',
  },
  {
    id: 'd900',
    label: '900일',
    day: 900,
    date: '2027-12-14',
    time: '14:00',
    weekday: '화',
  },
  {
    id: 'hoeyang',
    label: '회향',
    day: 1000,
    date: '2028-03-23',
    time: '14:00',
    weekday: '목',
    isFinal: true,
  },
]

export const TEMPLE = {
  name: '달마사',
  fullName: '흑석동 달마사',
  address: '서울특별시 동작구 서달로 50-26 (흑석동)',
  phone: '02-813-7425',
  phoneDisplay: '02)813-7425',
  phoneHref: 'tel:028137425',
  educationPhone: '010-8574-7475',
  hours: '종무소 08:00–17:00',
  siteUrl: 'https://dalmasa.org/49',
  siteHome: 'https://dalmasa.org',
  practiceName: '신묘장구대다라니 천일대정진기도',
  period: '2025.06.28 – 2028.03.23',
}

export const TIERS = [
  {
    id: 'gido',
    name: '기도 동참',
    amount: '1만원',
    amountNote: '사경집·펜 제공',
    description:
      '달마사에서 발행한 신묘장구대다라니 사경집과 사경펜을 제공합니다. 원하시는 수량만큼 추가 구매가 가능합니다.',
    perks: ['사경집 1권', '사경펜', '매 100일 봉안·독송 동참'],
    highlight: false,
  },
  {
    id: 'seolpan',
    name: '설판 동참',
    amount: '5만원 이상',
    amountNote: '자율 동참',
    description: '기도 당일 개인 축원을 올려 드립니다. 정성 어린 설판 동참으로 함께 정진합니다.',
    perks: ['기도 동참 혜택 포함', '기도 당일 개인 축원', '자율 금액 동참'],
    highlight: true,
  },
  {
    id: 'special',
    name: '특별법보시',
    amount: '500만원',
    amountNote: '500권 기준',
    description:
      '신묘장구대다라니 사경집 후면에 동참 가족(최대 2인)의 성함을 담아 드립니다. 매 100일 회향일마다 가족 축원을 올려 드립니다.',
    perks: [
      '사경집 후면 성함 기재 (최대 2인)',
      '매 100일 회향일 가족 축원',
      '500권 기준 특별 동참',
    ],
    highlight: false,
  },
] as const

export function milestoneDateTime(m: Milestone): Date {
  const [y, mo, d] = m.date.split('-').map(Number)
  const [h, mi] = m.time.split(':').map(Number)
  return new Date(y, mo - 1, d, h, mi, 0, 0)
}

export function formatKoreanDate(m: Milestone): string {
  const [y, mo, d] = m.date.split('-')
  return `${y}년 ${Number(mo)}월 ${Number(d)}일(${m.weekday})`
}

export function formatKoreanDateShort(m: Milestone): string {
  const [, mo, d] = m.date.split('-')
  return `${Number(mo)}.${Number(d)}(${m.weekday})`
}

/** Next upcoming milestone (by datetime). If all past, returns final. */
export function getNextMilestone(now = new Date()): Milestone {
  for (const m of MILESTONES) {
    if (milestoneDateTime(m) > now) return m
  }
  return MILESTONES[MILESTONES.length - 1]
}

export function getProgressPercent(now = new Date()): number {
  const start = milestoneDateTime(MILESTONES[0])
  const end = milestoneDateTime(MILESTONES[MILESTONES.length - 1])
  if (now <= start) return 0
  if (now >= end) return 100
  return Math.min(100, Math.max(0, ((now.getTime() - start.getTime()) / (end.getTime() - start.getTime())) * 100))
}

export function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime()
  return Math.ceil(ms / (1000 * 60 * 60 * 24))
}
