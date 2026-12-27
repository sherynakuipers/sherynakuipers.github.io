import { useTransform } from 'motion/react'
import { Node } from './Web.styles'

export default function WebNode({ positions, index, label, selected, discovered, onSelect }) {
  const left = useTransform(positions, (all) => `${all[index].x}%`)
  const top = useTransform(positions, (all) => `${all[index].y}%`)

  return (
    <Node
      type="button"
      style={{ left, top }}
      aria-pressed={selected}
      data-discovered={discovered}
      onClick={() => onSelect(index)}
    >
      {label}
    </Node>
  )
}
