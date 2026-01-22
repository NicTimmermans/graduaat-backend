import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Pencil, Trash2, Wand2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Spell} from '@/generated/prisma/client'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import {deleteSpellServerFunction} from '@/serverFunctions/spells'

interface SpellCardProps {
  spell: Spell
  editOnClick?: () => void
}

const SpellCard: FunctionComponent<SpellCardProps> = ({spell, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (spell: Spell) => {
    if (!confirm(`Are you sure you want to delete "${spell.name}"?`)) return

    await deleteSpellServerFunction({ id: spell.id })

    toast({
      title: 'Spell deleted',
      description: `${spell.name} has been removed.`,
    })
  }

  return (
    <Card
      className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg"
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="p-3 rounded-lg bg-primary/10">
            <Wand2 className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
          </div>
          <Badge variant="secondary">Level {spell.spellLevel}</Badge>
        </div>
        <CardTitle>{spell.name}</CardTitle>
        <Badge variant="secondary">{spell.actionEconomy}</Badge>
        <CardDescription>{spell.magicSchool} magic</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{spell.description}</p>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={editOnClick} className="ml-auto">
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(spell)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default SpellCard