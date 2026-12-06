import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { ImageSquare } from '@phosphor-icons/react'
import { cx } from '../lib/cls'

export type GalleryImage = { src: string; alt: string }

const ROTATIONS = [-6, 4, -2, 7, -4, 3, -5, 5]

const BG_COLORS = ['#E0D5C5', '#D6E59A', '#C9E0F2', '#F9D8C0', '#F6D7E8']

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
 * Stacked-card gallery that mimics the Framer Gallery Stack component.
 * Clicking the top card sends it flying to the right, then it re-inserts
 * at the bottom of the stack via framer-motion FLIP layout animation.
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
  const items = images
    ? images.map((img, i) => ({ id: `img-${i}`, ...img }))
    : placeholderLabels.map((label, i) => ({ id: `ph-${i}`, label, colorIndex: i }))

  const [stack, setStack] = useState(items.map((item) => item.id))

  function advance() {
    setStack((prev) => {
      const next = [...prev]
      const top = next.pop()!
      next.unshift(top)
      return next
    })
  }

  const count = stack.length

  return (
    <LayoutGroup>
      <div className={cx('gallery-stack-root', className)} role="region" aria-label="图片展示">
        <AnimatePresence initial={false}>
          {stack.map((id, stackPos) => {
            const isTop = stackPos === count - 1
            const itemIndex = items.findIndex((it) => it.id === id)
            const rot = ROTATIONS[itemIndex % ROTATIONS.length]
            // bottom cards get progressively smaller rotation steps toward center
            const rotAdj = isTop ? 0 : rot
            const zIdx = stackPos + 1

            return (
              <motion.div
                key={id}
                layoutId={id}
                className="gallery-stack-card"
                style={{ zIndex: zIdx }}
                initial={{ x: 600, opacity: 0, rotate: rot, scale: 0.9 }}
                animate={{ x: 0, opacity: 1, rotate: rotAdj, scale: 1 }}
                exit={{ x: 700, opacity: 0, scale: 0.88, rotate: rot, transition: { duration: 0.85, ease: [0.4, 0, 0.8, 1] } }}
                transition={{ duration: 1.0, ease: [0.12, 0.23, 0.5, 1], opacity: { duration: 1.4, ease: 'easeIn' } }}
                whileTap={isTop ? { x: 60, scale: 0.95, opacity: 0.7 } : undefined}
                onClick={isTop ? advance : undefined}
                role={isTop ? 'button' : undefined}
                tabIndex={isTop ? 0 : undefined}
                aria-label={isTop ? '点击查看下一张' : undefined}
                onKeyDown={isTop ? (e) => { if (e.key === 'Enter' || e.key === ' ') advance() } : undefined}
              >
                {'label' in (items[itemIndex] as object & { label?: string })
                  ? <PlaceholderCard label={(items[itemIndex] as { label: string }).label} colorIndex={itemIndex} />
                  : <img src={(items[itemIndex] as GalleryImage).src} alt={(items[itemIndex] as GalleryImage).alt} className="gallery-stack-img" draggable={false} />
                }
              </motion.div>
            )
          })}
        </AnimatePresence>
        <p className="gallery-stack-hint" aria-hidden>
          点击切换 {count - stack.indexOf(stack[count - 1])} / {count}
        </p>
      </div>
    </LayoutGroup>
  )
}
