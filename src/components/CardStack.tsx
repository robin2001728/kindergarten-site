import { useState } from 'react'
import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'

type CardImage = { src: string; alt?: string }

type CardStackProps = {
  images?: CardImage[]
  placeholderLabels?: string[]
  offset?: number
  scaleStep?: number
  dimStep?: number
  stiffness?: number
  damping?: number
  borderRadius?: number
  ratio?: string
  className?: string
  style?: CSSProperties
}

export function CardStack({
  images,
  placeholderLabels = ['环境照片 1', '环境照片 2', '环境照片 3'],
  offset = 8,
  scaleStep = 0.06,
  dimStep = 0.15,
  stiffness = 170,
  damping = 26,
  borderRadius = 12,
  ratio = '16 / 9',
  className = '',
  style,
}: CardStackProps) {
  const initialCards = images && images.length > 0
    ? images.map((image, index) => ({ id: `card_${index}`, ...image }))
    : placeholderLabels.map((label, index) => ({ id: `ph_${index}`, src: '', alt: label }))

  const [cards, setCards] = useState(initialCards)

  const moveToEnd = () => setCards((previous) => [...previous.slice(1), previous[0]])
  const spring = { type: 'spring' as const, stiffness, damping }

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: ratio,
        overflow: 'visible',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <ul style={{ position: 'relative', width: '100%', height: '100%', margin: 0, padding: 0 }}>
        {cards.map(({ id, src, alt }, index) => {
          const isFront = index === 0
          const brightness = Math.max(0.1, 1 - index * dimStep)
          const zIndex = cards.length - index

          return (
            <motion.li
              key={id}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius,
                listStyle: 'none',
                cursor: isFront ? 'grab' : 'auto',
                overflow: 'hidden',
                touchAction: 'none',
                zIndex,
              }}
              animate={{
                top: `${index * -offset}%`,
                scale: 1 - index * scaleStep,
                filter: `brightness(${brightness})`,
                zIndex,
              }}
              transition={spring}
              drag={isFront ? 'y' : false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragMomentum={false}
              onDragEnd={moveToEnd}
              whileDrag={isFront ? {
                scale: 1 - index * scaleStep + 0.05,
                rotate: 2,
                cursor: 'grabbing',
                zIndex: cards.length,
              } : {}}
            >
              {src ? (
                <img
                  src={src}
                  alt={alt || ''}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none', display: 'block' }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: ['#C9E0F2', '#D6E59A', '#F6D7E8', '#F9D8C0'][index % 4],
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    color: '#14261D',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  <span style={{ fontSize: 28 }}>✳</span>
                  <span>{alt}</span>
                  <small style={{ opacity: 0.6, fontSize: 12 }}>待园所提供 · 拖拽切换</small>
                </div>
              )}
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
