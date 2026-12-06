import { useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import { ImageSquare } from '@phosphor-icons/react'
import { cx } from '../lib/cls'

export type GalleryImage = { src: string; alt: string }

const BG_COLORS = ['#E0D5C5', '#D6E59A', '#C9E0F2', '#F9D8C0', '#F6D7E8']

// Per stack position (0 = bottom, last = top): visual style
const POSITION_STYLES = [
  { rotate: -7, x: -24, y: 10, opacity: 0.45, scale: 0.92 },
  { rotate:  5, x:  18, y: 14, opacity: 0.65, scale: 0.96 },
  { rotate:  0, x:   0, y:  0, opacity: 1,    scale: 1    },
]

function getPositionStyle(pos: number, total: number) {
  if (total <= 3) return POSITION_STYLES[pos] ?? POSITION_STYLES[0]
  // interpolate for larger stacks
  const ratio = pos / (total - 1)
  const lo = POSITION_STYLES[0], hi = POSITION_STYLES[2]
  return {
    rotate:  lo.rotate  + (hi.rotate  - lo.rotate)  * ratio,
    x:       lo.x       + (hi.x       - lo.x)       * ratio,
    y:       lo.y       + (hi.y       - lo.y)       * ratio,
    opacity: lo.opacity + (hi.opacity - lo.opacity) * ratio,
    scale:   lo.scale   + (hi.scale   - lo.scale)   * ratio,
  }
}

const TRANSITION = { duration: 1.5, ease: [0.12, 0.23, 0.5, 1] as const }
const WHILE_TAP   = { x: 1000, scale: 0.9, opacity: 0.7, transition: TRANSITION }

function PlaceholderCard({ label, colorIndex }: { label: string; colorIndex: number }) {
  return (
    <div
      style={{ background: BG_COLORS[colorIndex % BG_COLORS.length] }}
      className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 text-brand-900"
    >
      <ImageSquare size={28} weight="duotone" aria-hidden />
      <span className="caption-1">{label}</span>
      <span className="caption-5 text-brand-800">待园所提供</span>
    </div>
  )
}

/**
 * Replicates the Framer Gallery Stack component:
 * - All cards always in DOM, never mount/unmount
 * - layoutId FLIP handles position transitions
 * - whileTap flies the top card to x:1000, then layout animation brings it to the back
 * - Back cards are dimmed via opacity
 */
export function GalleryStack({
  images,
  placeholderLabels = ['园所环境全景', '室内环境', '户外活动场地'],
  className,
}: {
  images?: GalleryImage[]
  placeholderLabels?: string[]
  className?: string
}) {
  const ids = images
    ? images.map((_, i) => `img-${i}`)
    : placeholderLabels.map((_, i) => `ph-${i}`)

  // order[0] = bottom card id, order[last] = top card id
  const [order, setOrder] = useState([...ids])

  function advance() {
    setOrder((prev) => {
      const next = [...prev]
      const top = next.pop()!
      next.unshift(top)
      return next
    })
  }

  const count = order.length

  return (
    <LayoutGroup>
      <div
        className={cx('gallery-stack-root', className)}
        role="region"
        aria-label="图片展示"
      >
        {order.map((id, stackPos) => {
          const isTop = stackPos === count - 1
          const itemIndex = ids.indexOf(id)
          const ps = getPositionStyle(stackPos, count)

          return (
            <motion.div
              key={id}
              layoutId={id}
              className="gallery-stack-card"
              style={{ zIndex: stackPos + 1 }}
              animate={{
                rotate:  ps.rotate,
                x:       ps.x,
                y:       ps.y,
                opacity: ps.opacity,
                scale:   ps.scale,
              }}
              transition={TRANSITION}
              whileTap={isTop ? WHILE_TAP : undefined}
              onClick={isTop ? advance : undefined}
              role={isTop ? 'button' : undefined}
              tabIndex={isTop ? 0 : undefined}
              aria-label={isTop ? '点击查看下一张' : undefined}
              onKeyDown={
                isTop
                  ? (e) => { if (e.key === 'Enter' || e.key === ' ') advance() }
                  : undefined
              }
            >
              {images ? (
                <img
                  src={images[itemIndex].src}
                  alt={images[itemIndex].alt}
                  className="gallery-stack-img"
                  draggable={false}
                />
              ) : (
                <PlaceholderCard
                  label={placeholderLabels[itemIndex]}
                  colorIndex={itemIndex}
                />
              )}
            </motion.div>
          )
        })}
        <p className="gallery-stack-hint" aria-hidden>点击切换 · {count} 张</p>
      </div>
    </LayoutGroup>
  )
}
