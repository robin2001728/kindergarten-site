import { useState } from 'react'
import { motion } from 'framer-motion'
import { ImageSquare } from '@phosphor-icons/react'
import { cx } from '../lib/cls'
import { EditablePhoto } from './EditablePhoto'

export type GalleryImage = { src: string; alt: string }

const BG_COLORS = ['#E0D5C5', '#D6E59A', '#C9E0F2', '#F9D8C0', '#F6D7E8']
// Fixed rotation per card — stays with the card regardless of stack position
const CARD_ROTATIONS = [0, -3, 6, -3, 0, 6, -3, 0]

const TRANSITION = { delay: 0, duration: 1.0, ease: [0.12, 0.23, 0.5, 1] as const, type: 'tween' as const }
// whileTap applied to every card — the whole stack flies on press
const WHILE_TAP = { opacity: 0.7, rotate: 0, scale: 0.9, x: 1000, transition: TRANSITION }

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

export function GalleryStack({
  images,
  placeholderLabels = ['园所环境全景', '室内环境', '户外活动场地'],
  editableIds,
  className,
}: {
  images?: GalleryImage[]
  placeholderLabels?: string[]
  editableIds?: string[]
  className?: string
}) {
  const ids = images
    ? images.map((_, i) => `img-${i}`)
    : placeholderLabels.map((_, i) => `ph-${i}`)

  // order[0] = bottom card id, order[last] = top card id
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
    <div
      className={cx('gallery-stack-root', className)}
      role="button"
      tabIndex={0}
      aria-label="点击切换图片"
      onClick={advance}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') advance() }}
    >
      {order.map((id, stackPos) => {
        const isBottom = stackPos === 0
        const itemIndex = ids.indexOf(id)
        const rot = CARD_ROTATIONS[itemIndex % CARD_ROTATIONS.length]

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
            whileTap={WHILE_TAP}
          >
            {editableIds ? (
              <EditablePhoto
                id={editableIds[itemIndex]}
                className="gallery-stack-img"
                fallback={<PlaceholderCard label={placeholderLabels[itemIndex]} colorIndex={itemIndex} />}
              />
            ) : images ? (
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
  )
}
