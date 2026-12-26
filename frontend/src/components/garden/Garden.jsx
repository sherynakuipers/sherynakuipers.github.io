import { useGrowth } from '../../hooks/useGrowth'
import { BottomSprig, Can, GardenPlant, Root, Soil, TopSprig } from './Garden.styles'

export default function Garden() {
  const growth = useGrowth()

  return (
    <Root>
      <Soil>
        <GardenPlant growth={growth} />
        <Can />
      </Soil>
      <TopSprig />
      <BottomSprig />
    </Root>
  )
}
