import {getAllCharactersWithRaceForCurrentUser} from '@/dal/characters'
import CharactersClient from '@/app/(authenticated)/characters/charactersClient'
import {getRaces} from '@/dal/races'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'

export default async function CharactersPage() {
  const profile = await getSessionProfileFromCookie()
  const characters = await getAllCharactersWithRaceForCurrentUser(profile?.id as string)
  const races = await getRaces()

  return <CharactersClient characters={characters} races={races} />
}