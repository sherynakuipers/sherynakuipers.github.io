import Typography from '@mui/material/Typography'
import { useInView } from 'motion/react'
import { useRef, useState } from 'react'
import skills from '../../content/skills.json'
import { useSprout } from '../../hooks/useSprout'
import { Beds, Root, Skill, SkillList, SkillPlant } from './SkillsGarden.styles'

const PLANT_VIEW = '20 40 160 260'

function SkillBed({ title, skills }) {
  const ref = useRef(null)
  const isVisible = useInView(ref, { once: true, amount: 0.4 })
  const growth = useSprout(isVisible)
  const [active, setActive] = useState(null)

  return (
    <div ref={ref}>
      <SkillPlant
        viewBox={PLANT_VIEW}
        growth={growth}
        leafCount={skills.length}
        activeLeaf={active}
        onLeafHover={setActive}
      />
      <Typography variant="h3">{title}</Typography>
      <SkillList>
        {skills.map((skill, index) => (
          <Skill
            key={skill}
            data-active={index === active}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() => setActive(null)}
          >
            {skill}
          </Skill>
        ))}
      </SkillList>
    </div>
  )
}

export default function SkillsGarden() {
  return (
    <Root>
      <Typography variant="h2">{skills.title}</Typography>
      <Beds>
        {skills.groups.map((group) => (
          <SkillBed key={group.title} {...group} />
        ))}
      </Beds>
    </Root>
  )
}
