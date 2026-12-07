import { useState, type ComponentType, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ImageSquare, type IconProps } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { EditableText } from './EditableText'

export type CourseCardItem = {
  icon: ComponentType<IconProps>
  title: string
  text: string
  color: 'blue' | 'green' | 'pink' | 'orange'
  linkTo: string
  contentId?: string
}

const CARD_ROTATIONS = [0, -3, 6, -3]
const TRANSITION = { delay: 0, duration: 1, ease: [0.12, 0.23, 0.5, 1] as const, type: 'tween' as const }
const WHILE_TAP = { opacity: 0.7, rotate: 0, scale: 0.9, x: 1000, transition: TRANSITION }

export function CourseCardStack({ items }: { items: CourseCardItem[] }) {
  const ids = items.map((_, index) => `course-${index}`)
  const [order, setOrder] = useState(ids)

  function advance() {
    setOrder((previous) => {
      const next = [...previous]
      const top = next.pop()
      if (top) next.unshift(top)
      return next
    })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      advance()
    }
  }

  return (
    <div className="course-card-stack-root" role="group" aria-label="课程卡片，点击切换">
      {order.map((id, stackPosition) => {
        const itemIndex = ids.indexOf(id)
        const item = items[itemIndex]
        const Icon = item.icon
        const isBottom = stackPosition === 0

        return (
          <motion.article
            key={id}
            className={`course-card-stack-card card-${item.color}`}
            style={{ zIndex: stackPosition + 1 }}
            animate={{
              rotate: CARD_ROTATIONS[itemIndex % CARD_ROTATIONS.length],
              opacity: isBottom ? 0.6 : 1,
              x: 0,
              scale: 1,
            }}
            transition={TRANSITION}
            whileTap={WHILE_TAP}
            onClick={advance}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            aria-label={`${item.title}，点击切换课程卡片`}
          >
            <span className="course-icon"><Icon size={28} weight="duotone" aria-hidden /></span>
            <h3>{item.title}</h3>
            {item.contentId
              ? <EditableText id={item.contentId} fallback={item.text} as="p" />
              : <p>{item.text}</p>}
            <div role="img" aria-label={`${item.title}活动环境，待园所提供`} className="photo-placeholder course-image">
              <ImageSquare size={26} weight="duotone" aria-hidden />
              <span>{item.title}活动环境</span>
              <small>待园所提供 · 环境照片</small>
            </div>
            <Link
              to={item.linkTo}
              aria-label={`了解${item.title}`}
              className="round-arrow"
              onClick={(event) => event.stopPropagation()}
            >
              <ArrowRight size={20} aria-hidden />
            </Link>
          </motion.article>
        )
      })}
      <p className="course-card-stack-hint" aria-hidden>点击切换 · {items.length} 门课程</p>
    </div>
  )
}
