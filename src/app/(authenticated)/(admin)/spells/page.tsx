import { getSpells } from '@/dal/spells'
import SpellsClient from '@/app/(authenticated)/(admin)/spells/spellsClient'

export default async function SpellsPage() {
  const spells = await getSpells()

  return <SpellsClient spells={spells} />
}