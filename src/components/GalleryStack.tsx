import { useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import { ImageSquare } from '@phosphor-icons/react'
import { cx } from '../lib/cls'

export type GalleryImage = { src: string; alt: string }

const BG_COLORS = ['#E0D5C5', '#D6E59A', '#C9E0F2', '#F9D8C0', '#F6D7E8']
// Fixed rotation per card slot — same card always has same rotation
const ROTATIONS = [0, -3, 6, -3, 0, 6, -3, 0]

const TRANSITION = { duration: 0.55, ease: [0.12, 0.23, 0.5, 1] as const }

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
 * Replicates Framer Gallery Stack exactly:
 * - All cards always in DOM at same absolute position
 * - z-index cycles on tap (no mount/unmount)
 * - whileTap flies top card to x:1000; on release variant changes and it springs back
 * - Bottom card gets opacity:0.6 as the "just placed" dimming effect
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

  // order[0] = bottom, order[last] = top
  const [order, setOrder] = useState([...ids])
  const count = order.length

  function advance() {
    setOrder((prev) => {
      const next = [...prev]
      const top = next.pop()!
      next.unshift(top)
      return next
    })
  }

  return (
    <LayoutGroup>
      <div className={cx('gallery-stack-root', className)} role="region" aria-label="图片展示">
        {order.map((id, stackPos) => {
          const isTop = stackPos === count - 1
          const isBottom = stackPos === 0
          const itemIndex = ids.indexOf(id)
          const rot = ROTATIONS[itemIndex % ROTATIONS.length]

          return (
            <motion.div
              key={id}
              className="gallery-stack-card"
              style={{ zIndex: stackPos + 1 }}
              animate={{
                rotate: rot,
                opacity: isBottom ? 0.6 : 1,
                x: 0,
                scale: 1,
              }}
              transition={TRANSITION}
              whileTap={isTop ? { x: 1000, scale: 0.9, opacity: 0.7, transition: TRANSITION } : undefined}
              onClick={isTop ? advance : undefined}
              role={isTop ? 'button' : undefined}
              tabIndex={isTop ? 0 : undefined}
              aria-label={isTop ? '点击查看下一张' : undefined}
              onKeyDown={isTop ? (e) => { if (e.key === 'Enter' || e.key === ' ') advance() } : undefined}
            >
              {images ? (
                <img
                  src={images[itemIndex].src}
                  alt={images[itemIndex].alt}
                  className="gallery-stack-img"
                  draggable={false}
                />
              ) : (
                <PlaceholderCard label={placeholderLabels[itemIndex]} colorIndex={itemIndex} />
              )}
            </motion.div>
          )
        })}
        <p className="gallery-stack-hint" aria-hidden>点击切换 · {count} 张</p>
      </div>
    </LayoutGroup>
  )
}
