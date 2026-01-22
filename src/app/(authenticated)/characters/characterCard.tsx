import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Eye, Heart, Pencil, ShieldIcon, Swords, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {deleteCharacterServerFunction} from '@/serverFunctions/characters'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import Link from 'next/link'
import type {Route} from 'next'
import {AbilityScoreGrid} from '@/components/v0/ability-score-grid'
import type {CharacterWithRace} from '@/models/characters'

interface CharacterCardProps {
  character: CharacterWithRace
  editOnClick?: () => void
}

const CharacterCard: FunctionComponent<CharacterCardProps> = ({character, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (character: CharacterWithRace) => {
    if (confirm(`Are you sure you want to delete "${character.name}"?`)) {
      await deleteCharacterServerFunction({ id: character.id })

      toast({
        title: "Character deleted",
        description: `${character.name} has been removed.`,
      })
    }
  }

  return (
    <Card
      className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg"
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="p-3 rounded-lg bg-primary/10">
            <Swords className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
          </div>
          <Badge variant="outline">Level {character.level}</Badge>
        </div>
        <CardTitle className="truncate">{character.name}</CardTitle>
        <CardDescription className="truncate">{character.race.name || "Unknown Race"}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{character.description}</p>

        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span className="font-medium">{character.hitPoints}</span>
          </div>
          <div className="flex items-center gap-1">
            <ShieldIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />
            <span className="font-medium">{character.armorClass}</span>
          </div>
          <div className="text-xs text-muted-foreground truncate">{character.experience} XP</div>
        </div>

        <AbilityScoreGrid
          strength={character.strength}
          dexterity={character.dexterity}
          constitution={character.constitution}
          intelligence={character.intelligence}
          wisdom={character.wisdom}
          charisma={character.charisma}
          size="sm"
        />

        <div className="flex gap-2 pt-2">
          <Link href={`/characters/${character.id}` as Route} className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              <Eye className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">View</span>
            </Button>
          </Link>
          <Button variant="outline" size="icon" onClick={editOnClick}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => handleDelete(character)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default CharacterCard