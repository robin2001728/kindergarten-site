import { useState, useCallback } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import { ImageSquare } from '@phosphor-icons/react'
import { cx } from '../lib/cls'

export type GalleryImage = { src: string; alt: string }

const ROTATIONS = [-6, 4, -2, 7, -4, 3]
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

type CardEntry = { id: string; gen: number }

export function GalleryStack({
  images,
  placeholderLabels = ['园所环境全景', '室内环境', '户外活动场地'],
  className,
}: {
  images?: GalleryImage[]
  placeholderLabels?: string[]
  className?: string
}) {
  const baseIds = images
    ? images.map((_, i) => `img-${i}`)
    : placeholderLabels.map((_, i) => `ph-${i}`)

  // stack: bottom → top; gen increments each time a card is sent to bottom
  const [stack, setStack] = useState<CardEntry[]>(() =>
    baseIds.map((id) => ({ id, gen: 0 }))
  )
  const [topExiting, setTopExiting] = useState(false)

  const count = stack.length

  const advance = useCallback(() => {
    if (topExiting) return
    setTopExiting(true)
  }, [topExiting])

  function onExitComplete() {
    setTopExiting(false)
    setStack((prev) => {
      const next = [...prev]
      const top = next.pop()!
      next.unshift({ id: top.id, gen: top.gen + 1 })
      return next
    })
  }

  return (
    <LayoutGroup>
      <div className={cx('gallery-stack-root', className)} role="region" aria-label="图片展示">
        {stack.map((entry, stackPos) => {
          const isTop = stackPos === count - 1
          const itemIndex = baseIds.indexOf(entry.id)
          const rot = isTop ? 0 : ROTATIONS[itemIndex % ROTATIONS.length]
          const reactKey = `${entry.id}-${entry.gen}`

          return (
            <motion.div
              key={reactKey}
              layoutId={entry.id}
              className="gallery-stack-card"
              style={{ zIndex: stackPos + 1 }}
              // fade in from opacity 0 on remount (bottom insert)
              initial={{ opacity: 0, x: 1200, rotate: rot, scale: 0.85 }}
              animate={
                isTop && topExiting
                  ? { opacity: 0, x: 1200, rotate: 0, scale: 0.85 }
                  : { opacity: 1, x: 0, rotate: rot, scale: 1 }
              }
              transition={{
                duration: 1.5,
                ease: [0.12, 0.23, 0.5, 1],
                opacity: { duration: 1.5, ease: [0, 0, 0.5, 1] },
              }}
              onAnimationComplete={(def) => {
                if (isTop && topExiting && (def as { opacity?: number }).opacity === 0) {
                  onExitComplete()
                }
              }}
              onClick={isTop && !topExiting ? advance : undefined}
              role={isTop ? 'button' : undefined}
              tabIndex={isTop ? 0 : undefined}
              aria-label={isTop ? '点击查看下一张' : undefined}
              onKeyDown={
                isTop && !topExiting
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
                <PlaceholderCard label={placeholderLabels[itemIndex]} colorIndex={itemIndex} />
              )}
            </motion.div>
          )
        })}
        <p className="gallery-stack-hint" aria-hidden>
          点击切换 · {count} 张
        </p>
      </div>
    </LayoutGroup>
  )
}
