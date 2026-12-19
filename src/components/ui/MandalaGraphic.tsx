import { motion, useReducedMotion } from 'motion/react'

interface MandalaGraphicProps {
  className?: string
  opacity?: number
  animate?: boolean
}

export function MandalaGraphic({
  className = 'w-[520px] h-[520px]',
  opacity = 0.12,
  animate = true,
}: MandalaGraphicProps) {
  const prefersReduced = useReducedMotion()
  const shouldRotate = animate && !prefersReduced

  const gridLines = Array.from({ length: 10 }, (_, i) => 110 + i * 20)

  return (
    <motion.svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ opacity }}
      animate={shouldRotate ? { rotate: 360 } : undefined}
      transition={
        shouldRotate
          ? { duration: 140, repeat: Infinity, ease: 'linear' }
          : undefined
      }
    >
      {/* Outer compass rings */}
      <circle cx="200" cy="200" r="192" stroke="#B58B45" strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="200" cy="200" r="176" stroke="#B58B45" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="158" stroke="#80603B" strokeWidth="0.7" />

      {/* 8 Directional rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <line x1="200" y1="12" x2="200" y2="42" stroke="#B58B45" strokeWidth="1.1" />
          <polygon points="200,16 203.5,24 196.5,24" fill="#B58B45" />
        </g>
      ))}

      {/* Rotated square geometry */}
      <rect
        x="86"
        y="86"
        width="228"
        height="228"
        stroke="#B58B45"
        strokeWidth="0.8"
        transform="rotate(45 200 200)"
      />

      {/* 9x9 Vastu Purusha Mandala Grid */}
      <rect x="110" y="110" width="180" height="180" stroke="#80603B" strokeWidth="1.2" />
      {gridLines.map((pos) => (
        <g key={pos}>
          <line x1={pos} y1="110" x2={pos} y2="290" stroke="#B58B45" strokeWidth="0.55" />
          <line x1="110" y1={pos} x2="290" y2={pos} stroke="#B58B45" strokeWidth="0.55" />
        </g>
      ))}

      {/* Central Brahmasthan */}
      <rect x="170" y="170" width="60" height="60" stroke="#17264C" strokeWidth="1" />
      <circle cx="200" cy="200" r="14" stroke="#B58B45" strokeWidth="1" />
      <circle cx="200" cy="200" r="3.5" fill="#B58B45" />
    </motion.svg>
  )
}
