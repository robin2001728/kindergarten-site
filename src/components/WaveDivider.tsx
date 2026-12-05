export function WaveDivider({ fill, className = '' }: { fill: string; className?: string }) {
  return (
    <div className={`wave-divider ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" fill="none">
        <path d="M0 30C120 50 240 60 360 30S600 0 720 30 960 60 1080 30s240-30 360 0v30H0V30Z" fill={fill} />
      </svg>
    </div>
  )
}
