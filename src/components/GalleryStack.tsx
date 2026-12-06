import { useState } from 'react'
import { ImageSquare } from '@phosphor-icons/react'
import { cx } from '../lib/cls'

export type GalleryImage = { src: string; alt: string }

const STACK_OFFSETS = [
  { rotate: '-7deg', x: '-18px', y: '10px', z: 0 },
  { rotate: '5deg',  x: '14px',  y: '14px', z: 1 },
  { rotate: '-1deg', x: '0px',   y: '0px',  z: 2 },
]

function PlaceholderCard({ label, index }: { label: string; index: number }) {
  const colors = ['#E7DFCF', '#D6E59A', '#C9E0F2', '#F9D8C0', '#F6D7E8']
  return (
    <div
      style={{ background: colors[index % colors.length] }}
      className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 text-brand-900"
    >
      <ImageSquare size={32} weight="duotone" aria-hidden />
      <span className="caption-1">{label}</span>
      <span className="caption-5 text-brand-800">待园所提供</span>
    </div>
  )
}

/**
 * Stacked-card gallery. Pass `images` once photos are ready.
 * With no images, shows placeholder cards.
 * Click / tap the top card to cycle through the stack.
 */
export function GalleryStack({
  images,
  placeholderLabels = ['园所环境照片 1', '园所环境照片 2', '园所环境照片 3'],
  className,
}: {
  images?: GalleryImage[]
  placeholderLabels?: string[]
  className?: string
}) {
  const count = images ? images.length : placeholderLabels.length
  const [topIndex, setTopIndex] = useState(0)

  function advance() {
    setTopIndex((prev) => (prev + 1) % count)
  }

  // Build a visual order: top card last in DOM so it sits on top
  const order = Array.from({ length: count }, (_, i) => (topIndex + i) % count)

  return (
    <div
      className={cx('gallery-stack-root', className)}
      role="region"
      aria-label="图片展示"
    >
      {order.map((imgIdx, stackPos) => {
        const isTop = stackPos === order.length - 1
        const offset = STACK_OFFSETS[Math.min(stackPos, STACK_OFFSETS.length - 1)]
        return (
          <div
            key={imgIdx}
            className="gallery-stack-card"
            style={{
              zIndex: stackPos + 1,
              transform: `rotate(${offset.rotate}) translate(${offset.x}, ${offset.y})`,
              cursor: isTop ? 'pointer' : 'default',
            }}
            onClick={isTop ? advance : undefined}
            role={isTop ? 'button' : undefined}
            tabIndex={isTop ? 0 : undefined}
            aria-label={isTop ? '点击查看下一张' : undefined}
            onKeyDown={isTop ? (e) => { if (e.key === 'Enter' || e.key === ' ') advance() } : undefined}
          >
            {images ? (
              <img
                src={images[imgIdx].src}
                alt={images[imgIdx].alt}
                className="gallery-stack-img"
                draggable={false}
              />
            ) : (
              <PlaceholderCard label={placeholderLabels[imgIdx]} index={imgIdx} />
            )}
          </div>
        )
      })}
      <p className="gallery-stack-hint" aria-hidden>点击切换 {topIndex + 1} / {count}</p>
    </div>
  )
}
