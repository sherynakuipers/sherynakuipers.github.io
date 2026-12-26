import { Arm, Can, Drop, Handle, Shine } from './WateringCan.styles'

const drops = [
  { x: 150, delay: '0s' },
  { x: 160, delay: '0.5s' },
  { x: 169, delay: '0.9s' },
  { x: 178, delay: '0.25s' },
]

export default function WateringCan(props) {
  return (
    <svg viewBox="0 0 190 170" aria-hidden="true" {...props}>
      {drops.map(({ x, delay }) => (
        <Drop key={x} d={`M${x} 66v10`} style={{ animationDelay: delay }} />
      ))}
      <Can>
        <Handle d="M72 40C36 36 34 88 66 90" />
        <path d="M68 24L108 20L122 112L62 112Z" />
        <path d="M112 88L150 42L158 50L120 110Z" />
        <path d="M140 34L172 60L164 66L138 44Z" />
        <Shine d="M76 34L74 58M84 33L83 46" />
        <Arm d="M0 52L34 50C42 46 56 50 56 60C58 72 48 80 38 78L0 84Z" />
      </Can>
    </svg>
  )
}
