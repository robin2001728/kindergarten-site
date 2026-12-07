import { useEffect, useRef } from 'react'

export type Slide = { image?: { src: string; alt?: string }; title?: string }

export type CurvedCarouselProps = {
  items?: Slide[]
  placeholderLabels?: string[]
  curve?: number
  autoplay?: boolean
  speed?: number
  direction?: 'Left' | 'Right'
  cardWidth?: number
  cardHeight?: number
  gap?: number
  radius?: number
  momentum?: number
  showCaptions?: boolean
  showNumbers?: boolean
  className?: string
  style?: React.CSSProperties
  height?: number
}

const placeholderColors = ['#C9E0F2', '#D6E59A', '#F6D7E8', '#F9D8C0', '#E0D5C5']
const emptySlides: Slide[] = []
const emptyLabels: string[] = []

type MotionState = { offset: number; velocity: number; pointer: number | null; time: number }

export function CurvedCarousel({
  items = emptySlides,
  placeholderLabels = emptyLabels,
  curve = 0.4,
  autoplay = true,
  speed = 32,
  direction = 'Left',
  cardWidth = 250,
  cardHeight = 340,
  gap = 36,
  radius = 14,
  momentum = 0.92,
  showCaptions = true,
  showNumbers = true,
  className,
  style,
  height = 480,
}: CurvedCarouselProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const motionRef = useRef<MotionState>({ offset: 0, velocity: 0, pointer: null, time: 0 })
  const pausedRef = useRef(false)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const slides: Slide[] = items.length
      ? items
      : (placeholderLabels.length ? placeholderLabels : ['园所环境']).map((title) => ({ title }))
    const stride = cardWidth + gap
    const atlasWidth = Math.max(1, slides.length * stride)
    const atlas = document.createElement('canvas')
    atlas.width = atlasWidth
    atlas.height = cardHeight
    const atlasContext = atlas.getContext('2d')
    if (!atlasContext) return

    const drawCard = (index: number, image?: HTMLImageElement) => {
      const slide = slides[index]
      const x = index * stride
      const title = slide.title ?? slide.image?.alt ?? ''
      atlasContext.save()
      atlasContext.beginPath()
      atlasContext.roundRect(x, 0, cardWidth, cardHeight, radius)
      atlasContext.clip()
      atlasContext.fillStyle = placeholderColors[index % placeholderColors.length]
      atlasContext.fillRect(x, 0, cardWidth, cardHeight)

      if (image?.complete && image.naturalWidth > 0) {
        const scale = Math.max(cardWidth / image.naturalWidth, cardHeight / image.naturalHeight)
        const imageWidth = image.naturalWidth * scale
        const imageHeight = image.naturalHeight * scale
        atlasContext.drawImage(image, x + (cardWidth - imageWidth) / 2, (cardHeight - imageHeight) / 2, imageWidth, imageHeight)
      } else if (!slide.image?.src) {
        atlasContext.fillStyle = '#14261D'
        atlasContext.font = '600 18px "PingFang SC", "Microsoft YaHei", sans-serif'
        atlasContext.textAlign = 'center'
        atlasContext.textBaseline = 'middle'
        const words = [...title]
        const lineHeight = 28
        const lines: string[] = []
        let line = ''
        for (const char of words) {
          if (atlasContext.measureText(line + char).width > cardWidth - 40 && line) {
            lines.push(line)
            line = char
          } else line += char
        }
        if (line) lines.push(line)
        lines.forEach((text, lineIndex) => atlasContext.fillText(text, x + cardWidth / 2, cardHeight / 2 + (lineIndex - (lines.length - 1) / 2) * lineHeight))
      }

      if (showCaptions && title) {
        const gradient = atlasContext.createLinearGradient(0, cardHeight - 105, 0, cardHeight)
        gradient.addColorStop(0, 'rgba(255,255,255,0)')
        gradient.addColorStop(1, 'rgba(255,255,255,0.92)')
        atlasContext.fillStyle = gradient
        atlasContext.fillRect(x, cardHeight - 105, cardWidth, 105)
        atlasContext.fillStyle = '#14261D'
        atlasContext.textAlign = 'left'
        atlasContext.textBaseline = 'alphabetic'
        atlasContext.font = '600 15px "PingFang SC", "Microsoft YaHei", sans-serif'
        atlasContext.fillText(title, x + 16, cardHeight - (showNumbers ? 34 : 20), cardWidth - 32)
        if (showNumbers) {
          atlasContext.font = '500 11px "PingFang SC", "Microsoft YaHei", sans-serif'
          atlasContext.fillText(`${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`, x + 16, cardHeight - 15)
        }
      }
      atlasContext.restore()
    }

    slides.forEach((slide, index) => {
      if (slide.image?.src) {
        const image = new Image()
        image.crossOrigin = 'anonymous'
        image.onload = () => drawCard(index, image)
        image.onerror = () => drawCard(index)
        image.src = slide.image.src
      } else drawCard(index)
    })

    let frame = 0
    let viewWidth = 0
    let viewHeight = 0
    let pixelRatio = 1
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      viewWidth = Math.max(1, Math.round(rect.width * pixelRatio))
      viewHeight = Math.max(1, Math.round(rect.height * pixelRatio))
      canvas.width = viewWidth
      canvas.height = viewHeight
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    const draw = (now: number) => {
      const motion = motionRef.current
      const delta = motion.time ? Math.min((now - motion.time) / 1000, 0.05) : 0
      motion.time = now
      if (autoplay && !pausedRef.current && !reducedMotionRef.current && motion.pointer === null) {
        motion.offset += speed * delta * (direction === 'Left' ? 1 : -1)
      }
      motion.offset += motion.velocity
      motion.velocity *= momentum
      if (Math.abs(motion.velocity) < 0.02) motion.velocity = 0
      motion.offset = ((motion.offset % atlasWidth) + atlasWidth) % atlasWidth

      context.clearRect(0, 0, viewWidth, viewHeight)
      context.imageSmoothingEnabled = true
      const logicalWidth = viewWidth / pixelRatio
      const logicalHeight = viewHeight / pixelRatio
      const half = logicalWidth / 2
      const bend = curve
      const perspective = Math.max(900, (viewWidth / pixelRatio) * 1.15)
      const lift = Math.min(bend * 120, Math.max(0, (logicalHeight - cardHeight) / 2 + 16))
      const arc = (x: number) => x * (1 + bend * 0.2 * Math.pow(x / half, 2))
      for (let col = 0; col < viewWidth; col++) {
        const x = col / pixelRatio - half
        const normal = x / half
        const projected = perspective / (perspective + curve * 210 * normal * normal)
        const arcX = arc(x) + half
        const atlasX = ((Math.floor(arcX + motion.offset) % atlasWidth) + atlasWidth) % atlasWidth
        const destY = logicalHeight / 2 - lift * normal * normal - cardHeight * 0.5 * projected
        const destH = cardHeight * projected
        context.drawImage(atlas, atlasX, 0, 1, cardHeight, col, destY * pixelRatio, 1, destH * pixelRatio)
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const observer = new IntersectionObserver(([entry]) => { pausedRef.current = !entry.isIntersecting }, { threshold: 0.05 })
    observer.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      observer.disconnect()
    }
  }, [items, placeholderLabels, curve, autoplay, speed, direction, cardWidth, cardHeight, gap, radius, momentum, showCaptions, showNumbers])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { reducedMotionRef.current = preference.matches }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  const onPointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    motionRef.current.pointer = event.clientX
    motionRef.current.velocity = 0
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onPointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const motion = motionRef.current
    if (motion.pointer === null) return
    const delta = motion.pointer - event.clientX
    motion.offset += delta
    motion.velocity = delta
    motion.pointer = event.clientX
  }
  const onPointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    motionRef.current.pointer = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height, touchAction: 'pan-y', ...style }}
      aria-label="园所环境照片轮播。使用左右方向键切换，空格键暂停或继续。"
      role="img"
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') motionRef.current.velocity -= 42
        if (event.key === 'ArrowRight') motionRef.current.velocity += 42
        if (event.code === 'Space') {
          event.preventDefault()
          pausedRef.current = !pausedRef.current
        }
      }}
    />
  )
}
