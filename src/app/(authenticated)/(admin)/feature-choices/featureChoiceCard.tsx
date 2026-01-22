import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Eye, List, Pencil, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {FeatureChoice} from '@/generated/prisma/client'
import {deleteFeatureChoiceServerFunction} from '@/serverFunctions/featureChoices'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import type {Route} from 'next'
import Link from 'next/link'

interface FeatureChoiceCardProps {
  featureChoice: FeatureChoice
  editOnClick?: () => void
}

const FeatureChoiceCard: FunctionComponent<FeatureChoiceCardProps> = ({featureChoice, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (featureChoice: FeatureChoice) => {
    if (confirm(`Are you sure you want to delete "${featureChoice.name}"?`)) {
      await deleteFeatureChoiceServerFunction({ id: featureChoice.id })

      toast({
        title: "FeatureChoice deleted",
        description: `${featureChoice.name} has been removed.`,
      })
    }
  }

  return (
      <Card className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <div className="p-3 rounded-lg bg-primary/10">
              <List className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
            </div>
            <Badge variant="secondary">{featureChoice.numberOfChoices} {featureChoice.numberOfChoices < 1 ? "choices" : "choice"}</Badge>
          </div>
          <CardTitle>{featureChoice.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{featureChoice.description}</p>
          <div className="flex gap-2">
            <Link href={`/feature-choices/${featureChoice.id}` as Route} className="flex-1">
              <Button variant="outline" className="w-full bg-transparent">
                <Eye className="w-4 h-4 mr-2" />
                View
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={editOnClick}>
              <Pencil className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => handleDelete(featureChoice)}>
              <Trash2 className="w-4 h-4 text-destructive" />
            </Button>
          </div>
        </CardContent>
      </Card>
  )
}

export default FeatureChoiceCard