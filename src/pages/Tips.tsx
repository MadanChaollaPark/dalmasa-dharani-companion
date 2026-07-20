import {
  BookOpen,
  Flame,
  HandHeart,
  Heart,
  Info,
  ScrollText,
  Sunrise,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const SECTIONS = [
  {
    icon: BookOpen,
    title: '사경이란',
    body: [
      '사경(寫經)은 경전을 손으로 정성껏 베껴 쓰는 수행입니다. 글자 하나하나를 마음에 새기며 경전의 가르침과 하나 되는 시간입니다.',
      '신묘장구대다라니 천일대정진에서는 달마사에서 발행한 사경집으로 사경하고, 그 공덕이 독송과 봉안으로 이어집니다.',
    ],
  },
  {
    icon: ScrollText,
    title: '사경 방법',
    body: [
      '깨끗이 손을 씻고 조용한 공간을 마련합니다. 부처님 또는 경전에 합장 예경한 뒤 시작합니다.',
      '사경펜으로 한 획 한 획 또박또박 씁니다. 속도를 다투기보다 바르게 쓰려는 마음이 중요합니다.',
      '틀린 글자가 있어도 조급해하지 말고, 정성으로 이어서 완성합니다. 한 권을 마치면 기록해 두세요.',
      '매 100일 회향 전에 사경한 사경집을 준비해 사찰로 가져가 독송·봉안에 동참합니다.',
    ],
  },
  {
    icon: Heart,
    title: '마음가짐',
    body: [
      '「마음과 경전이 하나 되게」 — 결과보다 과정, 권수보다 오늘의 한 페이지에 마음을 둡니다.',
      '기도 동참은 자신을 위한 수행이면서, 가족과 중생을 위한 회향이기도 합니다.',
      '몸이 힘들 때는 짧게라도 앉아 다라니를 염하거나, 쉬었다가 다시 이어가도 좋습니다. 꾸준함이 공덕입니다.',
      '남을 비교하지 않습니다. 각자의 인연과 속도로 천일을 걸어갑니다.',
    ],
  },
  {
    icon: Sunrise,
    title: '100일 봉안 때 일어나는 일',
    body: [
      '천일 기간 동안 100일에 한 번씩, 각자가 사경한 사경집을 독송하고 봉안하는 의식을 총 10회 반복합니다.',
      '회향일 오후 2시, 준비하신 사경집으로 독송에 참여합니다.',
      '독송한 신묘장구대다라니 사경집은 대웅전 석가모니불 상단에 봉안됩니다.',
      '1,000일 기도 회향 시 봉안된 사경집을 소지합니다. 입재부터 회향까지 이어지는 여정의 마침표입니다.',
    ],
  },
  {
    icon: Flame,
    title: '일상 속 정진 팁',
    body: [
      '매일 같은 시간(아침 또는 잠들기 전)을 정해 두면 습관이 됩니다. 앱의 체크인으로 스트릭을 쌓아 보세요.',
      '하루 한 페이지라도 좋습니다. 적은 분량이 모여 한 권이 됩니다.',
      '다음 100일 이정표를 캘린더에 표시하고, 그 전에 완성할 권수를 가볍게 정해 둡니다.',
      '가족이나 도반과 함께하면 서로 독려가 됩니다. 기념 카드로 이정표를 나누어 보세요.',
    ],
  },
  {
    icon: HandHeart,
    title: '문의와 준비물',
    body: [
      '기도 동참(1만원) 시 사경집과 사경펜이 제공됩니다. 추가 수량은 종무소에서 구매할 수 있습니다.',
      '설판·특별법보시 동참은 기도 당일 축원 등 별도의 공덕이 있습니다. 동참 안내 페이지를 참고하세요.',
      '접수·일정 문의: 종무소 02-813-7425 (08:00–17:00)',
    ],
  },
]

export function Tips() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="text-center">
        <p className="text-sm font-medium text-brand">수행 안내</p>
        <h1 className="section-title mt-1">사경 안내</h1>
        <p className="section-sub">
          어떻게 쓰고, 어떤 마음으로 임하며, 100일 봉안 때 무엇이 이루어지는지 정리했습니다.
        </p>
      </header>

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm text-ink-muted">
        <Info size={18} className="mt-0.5 shrink-0 text-gold-dark" />
        <p>
          본 안내는 사찰 공개 일정·동참 안내를 바탕으로 한 개인 수행 도우미 설명입니다. 의식의
          세부 사항은 종무소 안내에 따라 주세요.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        {SECTIONS.map((s) => (
          <article key={s.title} className="card p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <s.icon size={20} />
              </span>
              <h2 className="font-serif text-lg font-bold text-ink sm:text-xl">{s.title}</h2>
            </div>
            <ul className="mt-4 space-y-2.5">
              {s.body.map((line) => (
                <li key={line} className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {line}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link to="/progress" className="btn-primary">
          정진 기록 시작
        </Link>
        <Link to="/timeline" className="btn-secondary">
          이정표 보기
        </Link>
      </div>
    </div>
  )
}
