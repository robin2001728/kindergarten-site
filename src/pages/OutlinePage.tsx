import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, BookOpenText } from '@phosphor-icons/react'
import type { OutlinePageData } from '../content/pages'
import { Container, Placeholder, PlaceholderMedia, Reveal } from '../components/ui'
import { cx } from '../lib/cls'

const OUTLINE_CARD_COLORS = ['bg-blue-card', 'bg-green-card', 'bg-orange-card', 'bg-pink-card', 'bg-cream']

const sectionBackgrounds: Record<string, Record<string, string>> = {
  走进我们: { intro: 'bg-surface', philosophy: 'bg-cream', history: 'bg-green-card', spaces: 'bg-pink-card' },
  课程与生活: { system: 'bg-blue-card', classes: 'bg-cream', day: 'bg-green-card', menu: 'bg-blue-card', events: 'bg-orange-card' },
  师资团队: { overview: 'bg-blue-card', leaders: 'bg-cream', staff: 'bg-green-card', growth: 'bg-orange-card' },
}

function sectionBackground(page: string, id: string, index: number) {
  return sectionBackgrounds[page]?.[id] ?? ['bg-blue-card', 'bg-cream', 'bg-green-card', 'bg-pink-card', 'bg-orange-card'][index % 5]
}

export function PageHeader({ eyebrow, title, description, accent }: { eyebrow: string; title: string; description: ReactNode; accent?: string }) {
  const accentAt = accent ? title.lastIndexOf(accent) : -1
  const titleContent = accentAt >= 0 ? <>{title.slice(0, accentAt)}<em className="accent-word">{accent}</em>{title.slice(accentAt + accent!.length)}</> : title
  return (
    <header className="page-header-nav-clear pt-12 pb-10 md:pt-16 md:pb-16">
      <Reveal>
      <Container className="flex flex-col gap-4">
        <Link to="/" className="inline-flex items-center gap-1 self-start body-5 text-stone-600 hover:text-stone-900">
          <ArrowLeft size={16} weight="bold" aria-hidden /> 返回首页
        </Link>
        <p className="caption-3 text-brand-800">{eyebrow}</p>
        <h1 className="max-w-[900px] heading-4 md:heading-3">{titleContent}</h1>
        <div className="max-w-[680px] body-3 text-stone-700 md:title-2">{description}</div>
      </Container>
      </Reveal>
    </header>
  )
}

export function OutlinePage({ data, children, accent, topContent }: { data: OutlinePageData; children?: ReactNode; accent?: string; topContent?: ReactNode }) {
  return (
    <>
      <title>{`${data.metaTitle}｜云时代传承幼儿园`}</title>
      <PageHeader eyebrow={data.eyebrow} title={data.title} description={data.description} accent={accent} />

      {/* 页内目录 */}
      <Container className="pb-6"><Reveal>
        <nav aria-label="本页目录" className="scroll-row flex flex-wrap gap-2">
          {data.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 whitespace-nowrap rounded-full bg-blue-card px-3 py-2 body-5 ring-1 ring-stone-200 ring-inset hover:bg-green-card">
              {s.title}
            </a>
          ))}
        </nav>
      </Reveal></Container>

      {topContent}

      {data.sections.map((section, si) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className={cx('scroll-mt-24 py-12 md:py-16', sectionBackground(data.metaTitle, section.id, si))}>
          <Container className="flex flex-col gap-8">
            <Reveal><div className="flex max-w-[680px] flex-col gap-2">
                <h2 id={`${section.id}-title`} className="heading-5">
                  {section.title}
                </h2>
                {section.intro && <p className="body-3 text-stone-600">{section.intro}</p>}
              </div></Reveal>
            <ul className={cx('grid gap-4 sm:grid-cols-2', section.cols === 3 && 'lg:grid-cols-3')}>
              {section.items.map((item, i) => (
                <li key={item.title}>
                  <Reveal delay={200 + (i % 4) * 150} className="h-full">
                    <div className={cx('flex h-full flex-col gap-3 rounded-2xl p-6', item.title === '所获荣誉' ? 'honor-placeholder-card' : OUTLINE_CARD_COLORS[i % OUTLINE_CARD_COLORS.length])}>
                      {item.media && <PlaceholderMedia label={`${item.title}照片`} className="rounded-lg" />}
                      {!item.media && <BookOpenText size={24} weight="duotone" className="text-brand-700" aria-hidden />}
                      <h3 className="title-1">
                        {data.metaTitle === '课程与生活' && section.id === 'system' && item.title !== '特色课程' ? (
                          <Link to={`/curriculum/${({ 健康: 'health', 语言: 'language', 社会: 'social', 科学: 'science', 艺术: 'art' } as Record<string, string>)[item.title]}`} className="hover:text-brand-800">{item.title}</Link>
                        ) : data.metaTitle === '师资团队' && section.id === 'staff' ? (
                          <Link to={`/teachers/${({ 主班老师: 'lead-teacher', 配班老师: 'assistant-teacher', 保育老师: 'care-teacher' } as Record<string, string>)[item.title]}`} className="hover:text-brand-800">{item.title}</Link>
                        ) : item.title}
                      </h3>
                      {item.text && <p className="body-3 text-stone-700">{item.text}</p>}
                      {item.fact && <Placeholder label={item.fact} className="self-start" />}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}
      {children}
    </>
  )
}
