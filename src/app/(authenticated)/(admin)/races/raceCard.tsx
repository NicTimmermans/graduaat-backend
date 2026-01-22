import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Pencil, Trash2, Users} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Race} from '@/generated/prisma/client'
import {deleteRaceServerFunction} from '@/serverFunctions/races'
import {useToast} from '@/hooks/use-toast'

interface RaceCardProps {
  race: Race
  editOnClick?: () => void
}

const RaceCard: FunctionComponent<RaceCardProps> = ({race, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (race: Race) => {
    if (confirm(`Are you sure you want to delete "${race.name}"?`)) {
      await deleteRaceServerFunction({ id: race.id })

      toast({
        title: "Race deleted",
        description: `${race.name} has been removed.`,
      })
    }
  }

  return (
    <Card className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="p-3 rounded-lg bg-primary/10">
            <Users className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
          </div>
        </div>
        <CardTitle>{race.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{race.description}</p>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={editOnClick} className="ml-auto">
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(race)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default RaceCard