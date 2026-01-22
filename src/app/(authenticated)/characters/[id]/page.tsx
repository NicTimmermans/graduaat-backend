import {getAvailableClassesForCharacter} from '@/dal/classes'
import Link from 'next/link'
import type {Route} from 'next'
import {Button} from '@/components/ui/button'
import type React from 'react'
import {getFullCharacterForUser} from '@/dal/characters'
import type {Class} from '@/generated/prisma/client'
import {getAvailableSkillsForCharacter} from '@/dal/skills'
import CharacterDetailsClient from '@/app/(authenticated)/characters/[id]/characterDetailsClient'
import {getRaces} from '@/dal/races'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'

export default async function CharacterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const profile = await getSessionProfileFromCookie()
  const characterId = await params
  const character = await getFullCharacterForUser(characterId.id, profile?.id as string)

  if (!character) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Character not found</h2>
        <Link href={'/characters' as Route}>
          <Button variant="link">Back to Characters</Button>
        </Link>
      </div>
    )
  }
  else
  {
    const characterClasses: Class[] = character.characterClasses.map(cc => cc.class)
    const availableClasses = await getAvailableClassesForCharacter(character.id, characterClasses)
    const availableSkills = await getAvailableSkillsForCharacter(character.id,)
    const races = await getRaces()

    return <CharacterDetailsClient character={character} races={races} availableClasses={availableClasses} availableSkills={availableSkills}/>
  }
}