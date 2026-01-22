import { getRaces } from '@/dal/races'
import RacesClient from './racesClient'

export default async function RacesPage() {
  const races = await getRaces()

  return <RacesClient races={races} />
}