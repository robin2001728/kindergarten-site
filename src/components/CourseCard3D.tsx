import { useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

type CourseCardProps = {
  icon: ReactNode
  title: string
  description: ReactNode
  image: ReactNode
  link: ReactNode
  colorClass: string
  accentColor: string
}

export function CourseCard3D({ icon, title, description, image, link, colorClass, accentColor }: CourseCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const isInView = useInView(cardRef, { amount: 0.1 })
  const prefersReducedMotion = useReducedMotion()
  const shouldAnimate = !prefersReducedMotion && isInView

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 180, damping: 24, mass: 0.7 })
  const sy = useSpring(my, { stiffness: 180, damping: 24, mass: 0.7 })

  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const contentX = useTransform(sx, [-0.5, 0.5], [-7, 7])
  const contentY = useTransform(sy, [-0.5, 0.5], [-7, 7])
  const imageX = useTransform(sx, [-0.5, 0.5], [-20, 20])
  const imageY = useTransform(sy, [-0.5, 0.5], [-20, 20])

  function move(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    mx.set(Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)))
    my.set(Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)))
  }

  function leave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <div className="course-card-perspective" style={{ perspective: 1400 }}>
      <motion.article
        ref={cardRef}
        className={`course-card ${colorClass} course-card-3d`}
        onMouseMove={shouldAnimate ? move : undefined}
        onMouseLeave={leave}
        style={{
          rotateX: shouldAnimate ? rotateX : 0,
          rotateY: shouldAnimate ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        whileHover={shouldAnimate ? { scale: 1.025 } : undefined}
        transition={{ scale: { type: 'spring', stiffness: 260, damping: 22 } }}
      >
        {shouldAnimate && (
          <motion.div
            className="course-card-glow"
            style={{ background: `radial-gradient(circle at 20% 25%, ${accentColor}88 0%, transparent 50%), radial-gradient(circle at 80% 75%, ${accentColor}44 0%, transparent 50%)` }}
            animate={{ rotate: [0, 4, -3, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <motion.div
          className="course-card-inner"
          style={{ x: shouldAnimate ? contentX : 0, y: shouldAnimate ? contentY : 0 }}
        >
          <span className="course-icon">{icon}</span>
          <h3>{title}</h3>
          {description}
          <motion.div className="course-card-image-parallax" style={{ x: shouldAnimate ? imageX : 0, y: shouldAnimate ? imageY : 0 }}>
            {image}
          </motion.div>
          {link}
        </motion.div>
      </motion.article>
    </div>
  )
}
